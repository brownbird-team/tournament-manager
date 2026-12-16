import { string, z } from 'zod';
import { defineEnvVars } from '@sveltejs/kit/env';

const IMAGE_SIZE_REGEX = /^(?:(?<mb>\d+(?:\.\d+)?)MB|(?:(?<b>\d+)B))$/
const SUPPORTED_IMAGE_FORMATS = ['jpeg','jpg', 'png', 'gif', "webp", "avif"] as const;

export const variables = defineEnvVars({
	APP_NAME: {
		public: true,
		schema: z
			.string()
			.default('BrownBird Tournament Manager'),
	},
	DATABASE_URL: {
		description: 'The database connection string.',
	},
	OAUTH_REQUEST_LIFETIME: {
		schema: z
			.string()
			.regex(/^\d+$/)
			.transform(Number)
			.default(15*60),
	},
	ORIGIN: {
		schema: z
			.url()
			.transform(url => url.replace(/\/+$/, ''))
			.default('http://localhost:5173'),
	},

	BBAUTH_CLIENT_ID: {
		schema: z.string(),
	},
	BBAUTH_CLIENT_SECRET: {
		schema: z.string(),
	},

	GOOGLE_CLIENT_ID: {
		schema: z.string(),
	},
	GOOGLE_CLIENT_SECRET: {
		schema: z.string(),
	},
	IMAGE_STORAGE_PATH: {
		schema: z.string()
	},
	MAX_IMAGE_SIZE: {
		schema: z
			.string()
			.regex(IMAGE_SIZE_REGEX)
			.transform((val) => {
				const {mb, b} = val.match(IMAGE_SIZE_REGEX)!.groups!


				return mb !== undefined
					? Math.round(Number(mb) * 1024 * 1024)
					: Math.round(Number(b))

			})
			.default(5 * 1024 * 1024) // 5MB
	},
	ALLOWED_IMAGE_TYPES: {
		schema: z
			.string()
			.transform((val) => 
				val
					.split(",")
					.map((extension) => extension.trim().toLowerCase())
					.filter((t) => t !== "") // Should prevent trailing commas at the end
					.map((t) => (t == 'jpg' ? 'jpeg' : t))
			)
			.pipe(z.array(z.enum(SUPPORTED_IMAGE_FORMATS)))
			.default([...SUPPORTED_IMAGE_FORMATS])
	},
	PROFILE_IMAGE_HEIGHT: {
		schema: z
			.string()
			.transform(Number)
			.pipe(z.int().positive())
			.default(800)
	},
	PROFILE_IMAGE_WIDTH: {
		schema: z
			.string()
			.transform(Number)
			.pipe(z.int().positive())
			.default(800)
	},
	JPEG_QUALITY: {
		schema: z
			.string()
			.transform(Number)
			.pipe(z.int().min(1).max(100))
			.default(80)
	}
});
