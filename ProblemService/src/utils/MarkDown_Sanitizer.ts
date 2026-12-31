import marked from "marked";
import logger from "../config/logger.config";
import sanitizeHtml from "sanitize-html";
import TurndownService from "turndown";
export const SanitizeMarkDown = async (MarkDown: string): Promise<string> => {
  if (!MarkDown || typeof MarkDown !== "string") {
    return "";
  }

  try {
    const convertedHtml = await marked.parse(MarkDown);
    const sanitizedHTML = sanitizeHtml(convertedHtml, {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat([
        "img",
        "pre",
        "code",
      ]),
      allowedAttributes: {
        ...sanitizeHtml.defaults.allowedAttributes,
        img: ["src", "alr", "title"],
        code: ["class"],
        pre: ["class"],
        a: ["href", "target"],
      },
      allowedSchemes: ["http", "https"],
      allowedSchemesByTag: {
        img: ["http", "https"],
      },
    });

    const tds = new TurndownService();
    return tds.turndown(sanitizedHTML);
  } catch (error) {
    logger.error("Error Sanitizeing MarkDown", error);
    return "";
  }
};
