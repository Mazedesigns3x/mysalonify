import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export interface DevReviewNote {
  id: string;
  route: string;
  section: string;
  selector: string;
  tag: string;
  textPreview: string;
  imageSrc?: string;
  note: string;
  createdAt: string;
}

const NOTES_FILE = path.join(process.cwd(), ".dev-review-notes.json");

function isDev(): boolean {
  return process.env.NODE_ENV === "development";
}

async function readNotes(): Promise<DevReviewNote[]> {
  try {
    const raw = await fs.readFile(NOTES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeNotes(notes: DevReviewNote[]): Promise<void> {
  await fs.writeFile(NOTES_FILE, JSON.stringify(notes, null, 2), "utf8");
}

export async function GET() {
  if (!isDev()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const notes = await readNotes();
  return NextResponse.json({ notes });
}

export async function POST(request: NextRequest) {
  if (!isDev()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  try {
    const body = (await request.json()) as Partial<DevReviewNote>;
    const noteText = typeof body.note === "string" ? body.note.trim() : "";
    if (!noteText) {
      return NextResponse.json({ error: "Notiz darf nicht leer sein." }, { status: 400 });
    }

    const notes = await readNotes();
    const item: DevReviewNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      route: typeof body.route === "string" ? body.route : "/",
      section: typeof body.section === "string" ? body.section : "Seite",
      selector: typeof body.selector === "string" ? body.selector : "",
      tag: typeof body.tag === "string" ? body.tag : "element",
      textPreview: typeof body.textPreview === "string" ? body.textPreview.slice(0, 140) : "",
      imageSrc: typeof body.imageSrc === "string" && body.imageSrc ? body.imageSrc : undefined,
      note: noteText,
      createdAt: new Date().toISOString(),
    };

    notes.push(item);
    await writeNotes(notes);
    return NextResponse.json({ note: item, notes });
  } catch {
    return NextResponse.json({ error: "Ungueltige Anfrage." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isDev()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const clearAll = searchParams.get("all") === "1";

  if (clearAll) {
    await writeNotes([]);
    return NextResponse.json({ notes: [] });
  }

  if (!id) {
    return NextResponse.json({ error: "ID fehlt." }, { status: 400 });
  }

  const notes = await readNotes();
  const next = notes.filter((item) => item.id !== id);
  await writeNotes(next);
  return NextResponse.json({ notes: next });
}
