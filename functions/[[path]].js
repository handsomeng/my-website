// Cloudflare Pages Functions
// 这个文件用于处理所有路由

export async function onRequest(context) {
  // 对于静态文件，直接返回
  return context.next();
}
