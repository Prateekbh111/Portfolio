/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'assets.aceternity.com',
			},
			{
				protocol: 'https',
				hostname: 'api.microlink.io',
			},
			{
				protocol: 'https',
				hostname: 'github.com',
			},
		],
	},
};

export default nextConfig;
