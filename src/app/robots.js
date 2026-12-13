export default function robots() {
 return {
 rules: {
 userAgent: '*',
 allow: '/',
 disallow: ['/admin', '/api/'],
 },
 sitemap: 'https://globusphere.com/sitemap.xml',
 };
}
