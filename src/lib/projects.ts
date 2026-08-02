import {
  collection,
  doc,
  type FirestoreError,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "./firebase-data";
import type { Project, ProjectStatus } from "./types";

const PROJECTS_COLLECTION = "projects";

interface ProjectDoc {
  ownerId: string;
  name: string;
  status: ProjectStatus;
  floorPlanUrl: string;
  floorPlanPath: string;
  renderUrl: string | null;
  renderPath: string | null;
  style: string;
  errorMessage: string | null;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

function toMillis(value: Timestamp | null | undefined): number {
  return value instanceof Timestamp ? value.toMillis() : Date.now();
}

function toProject(id: string, data: ProjectDoc): Project {
  return {
    id,
    ownerId: data.ownerId,
    name: data.name,
    status: data.status,
    floorPlanUrl: data.floorPlanUrl,
    floorPlanPath: data.floorPlanPath,
    renderUrl: data.renderUrl,
    renderPath: data.renderPath,
    style: data.style,
    errorMessage: data.errorMessage,
    createdAt: toMillis(data.createdAt),
    updatedAt: toMillis(data.updatedAt),
  };
}

export async function createProject({
  userId,
  name,
  style,
  floorPlanFile,
}: {
  userId: string;
  name: string;
  style: string;
  floorPlanFile: File;
}): Promise<string> {
  const projectRef = doc(collection(db, PROJECTS_COLLECTION));
  const projectId = projectRef.id;
  const floorPlanPath = `users/${userId}/projects/${projectId}/floor-plan-${floorPlanFile.name}`;
  const storageRef = ref(storage, floorPlanPath);

  await uploadBytes(storageRef, floorPlanFile, { contentType: floorPlanFile.type });
  const floorPlanUrl = await getDownloadURL(storageRef);

  await setDoc(projectRef, {
    ownerId: userId,
    name,
    style,
    status: "pending",
    floorPlanUrl,
    floorPlanPath,
    renderUrl: null,
    renderPath: null,
    errorMessage: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return projectId;
}

export function subscribeToProjects(
  userId: string,
  callback: (projects: Project[]) => void,
  onError: (error: FirestoreError) => void,
): () => void {
  const q = query(
    collection(db, PROJECTS_COLLECTION),
    where("ownerId", "==", userId),
    orderBy("createdAt", "desc"),
  );

  return onSnapshot(
    q,
    (snapshot) => {
      callback(snapshot.docs.map((d) => toProject(d.id, d.data() as ProjectDoc)));
    },
    onError,
  );
}

export function subscribeToProject(
  projectDocId: string,
  callback: (project: Project | null) => void,
  onError: (error: FirestoreError) => void,
): () => void {
  return onSnapshot(
    doc(db, PROJECTS_COLLECTION, projectDocId),
    (snapshot) => {
      if (!snapshot.exists()) {
        callback(null);
        return;
      }
      callback(toProject(snapshot.id, snapshot.data() as ProjectDoc));
    },
    onError,
  );
}
