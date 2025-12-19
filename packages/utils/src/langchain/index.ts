import { WebPDFLoader } from "@langchain/community/document_loaders/web/pdf";

import mammoth from "mammoth";
import { getFileExtension } from "../string/ext";

export const langChainLoader = {
  extractDocumentsFromPDF: async (file: File) => {
    const loader = new WebPDFLoader(file, {
      pdfjs: () =>
        import("pdfjs-dist").then((module) => {
          module.GlobalWorkerOptions.workerSrc = "../worker.js";
          return module;
        }),
    });
    try {
      const docs = await loader.load();
      return docs;
    } catch {
      return null;
    }
  },
  extractFromDocxFile: async (file: File) => {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return [
      {
        pageContent: result.value,
        metadata: { source: file.name },
      },
    ];
  },
  extractFromTxtFile: async (file: File) => {
    const text = await file.text();
    return [
      {
        pageContent: text,
        metadata: { source: file.name },
      },
    ];
  },
};

export const documentLoader = async (file: File) => {
  const ext = getFileExtension(file.name);
  if (["docx"].indexOf(ext) > -1) {
    const doc = await langChainLoader.extractFromDocxFile(file);
    return doc;
  }
  if (ext === "pdf") {
    const doc = await langChainLoader.extractDocumentsFromPDF(file);

    return doc;
  }
  if (ext === "txt") {
    const doc = await langChainLoader.extractFromTxtFile(file);
    return doc;
  }
  return null;
};
