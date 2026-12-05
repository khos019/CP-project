// Only the binding module is ambient: browser code keeps the DOM library types.
declare module "cloudflare:workers" {
  export const env: Record<string, unknown> & {
    DB?: import("@cloudflare/workers-types").D1Database;
  };
}
