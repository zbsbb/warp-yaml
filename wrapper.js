export default { async fetch(req, env) { return new Response("pong kv=" + !!env.KV + " admin=" + !!env.ADMIN); } };
