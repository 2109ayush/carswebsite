/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  exportPathMap: async function () {
    const paths = {
      '/': { page: '/' },
      '/brands': { page: '/brands' },
    }

    const brandSlugs = [
      'mahindra', 'honda', 'maruti-suzuki', 'land-rover',
      'toyota', 'bmw', 'audi', 'mercedes-benz'
    ]

    brandSlugs.forEach(slug => {
      paths[`/brands/${slug}`] = { page: '/brands/[[...slug]]', query: { slug } }
    })

    return paths
  },
}

module.exports = nextConfig