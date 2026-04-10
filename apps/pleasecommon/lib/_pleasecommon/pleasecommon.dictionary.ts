
import { serviceDictionary } from "@akanjs/dictionary";

import type { PleasecommonEndpoint } from "./pleasecommon.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<PleasecommonEndpoint>((fn) => ({}))
  .translate({});
