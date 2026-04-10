
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class PleasecommonInternal extends internal(srv.pleasecommon, () => ({})) {}

export class PleasecommonEndpoint extends endpoint(srv.pleasecommon, () => ({})) {}
  