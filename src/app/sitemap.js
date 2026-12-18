import pool from '@/lib/db';
export default async function sitemap() {
 const baseUrl = 'https://globusphere.com';
 // Static core pages
 const staticRoutes = [
 { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', 
priority: 1.0 },
 { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 
'monthly', priority: 0.8 },
 { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency:
 'weekly', priority: 0.9 },
 { url: `${baseUrl}/industries`, lastModified: new Date(), changeFrequency: 
'monthly', priority: 0.8 },
 ];
 // Dynamic service pages from MySQL
 let serviceRoutes = [];
 try {
 const [services] = await pool.query('SELECT slug, created_at FROM services');
 serviceRoutes = services.map((service) => ({
 url: `${baseUrl}/services/${service.slug}`,
 lastModified: service.created_at ? new Date(service.created_at) : new 
Date(),
 changeFrequency: 'weekly',
 priority: 0.9,
 }));
 } catch (error) {
 console.error('Sitemap DB error:', error);
 }
 return [...staticRoutes, ...serviceRoutes];
}
