/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // Old resume URL (shared on LinkedIn and in PDFs) points to the
        // current English resume.
        source: "/Richard_Rodas_CV_FullStack_Developer.pdf",
        destination: "/Richard-Rodas-Resume.pdf",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig
