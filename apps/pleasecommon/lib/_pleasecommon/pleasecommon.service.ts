
import { serve } from "@akanjs/service";

export class PleasecommonService extends serve("pleasecommon" as const, { serverMode: "batch" }, () => ({})) {}
