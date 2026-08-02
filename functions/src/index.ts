import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";
import { defineSecret } from "firebase-functions/params";
import { logger } from "firebase-functions";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { generateRenderImage } from "./lib/gemini";
import { uploadAndGetDownloadUrl } from "./lib/storage";

initializeApp();

const geminiApiKey = defineSecret("GEMINI_API_KEY");

export const generateRender = onDocumentCreated(
  {
    document: "projects/{projectId}",
    secrets: [geminiApiKey],
    timeoutSeconds: 120,
    memory: "512MiB",
  },
  async (event) => {
    const snapshot = event.data;
    if (!snapshot) return;

    const { projectId } = event.params;
    const project = snapshot.data();
    const db = getFirestore();
    const docRef = db.collection("projects").doc(projectId);

    if (project.status !== "pending") {
      logger.info(`Skipping ${projectId}: status is ${project.status}, not pending.`);
      return;
    }

    try {
      await docRef.update({ status: "processing", updatedAt: FieldValue.serverTimestamp() });

      const bucket = getStorage().bucket();
      const [floorPlanBytes] = await bucket.file(project.floorPlanPath).download();
      const [metadata] = await bucket.file(project.floorPlanPath).getMetadata();

      const render = await generateRenderImage({
        apiKey: geminiApiKey.value(),
        floorPlanBytes,
        floorPlanMimeType: metadata.contentType ?? "image/png",
        style: project.style,
      });

      const extension = render.mimeType === "image/jpeg" ? "jpg" : "png";
      const renderPath = `users/${project.ownerId}/projects/${projectId}/render.${extension}`;
      const renderUrl = await uploadAndGetDownloadUrl(
        bucket,
        renderPath,
        render.bytes,
        render.mimeType,
      );

      await docRef.update({
        status: "complete",
        renderUrl,
        renderPath,
        errorMessage: null,
        updatedAt: FieldValue.serverTimestamp(),
      });
    } catch (error) {
      logger.error(`Render generation failed for project ${projectId}`, error);
      await docRef.update({
        status: "failed",
        errorMessage: error instanceof Error ? error.message : "Unknown error during generation.",
        updatedAt: FieldValue.serverTimestamp(),
      });
    }
  },
);
