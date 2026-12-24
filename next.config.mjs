/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/payementvalid",
        destination: "/paiement-valide",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
