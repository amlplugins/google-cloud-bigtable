/**
 * @amlplugins/google-cloud-bigtable
 *
 * Thin namespaced re-export of the native @google-cloud/bigtable SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Cloud Bigtable.
 */

import * as _sdk from "@google-cloud/bigtable";
export * from "@google-cloud/bigtable";
export { _sdk as sdk };
export default _sdk;
