import type { Plugin } from "unified";
import type * as Mdast from "mdast";
import type * as Latex from "@unified-latex/unified-latex-types";
import { toUnifiedLatex, type Options } from "mdast-util-to-texast";

const remarkRetex: Plugin<[Options?], Mdast.Root, Latex.Root> = function (options) {
    return function (tree, file) {
        // If you want warnings recorded on vfile, you can thread `file` into the util later.
        return toUnifiedLatex(tree, options);
    };
};

export default remarkRetex;
export type { Options } from "mdast-util-to-texast";
