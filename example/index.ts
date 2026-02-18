import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRetex from "remark-retex";

const processor = unified()
    .use(remarkParse)
    .use(remarkRetex, {
        codeBlockEnv: "verbatim",
        headingMacros: { 1: "section", 2: "subsection" }
    });

const latexAst = processor.parse("# Hello") as any; // mdast
const texAst = await processor.run(latexAst);       // unified-latex Root
console.log(JSON.stringify(texAst, null, 2));
