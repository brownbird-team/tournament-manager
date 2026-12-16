import type { PageServerLoad } from './$types';

import { error } from '@sveltejs/kit';
import { userRepo } from '#lib/server/loader.ts';

export const load: PageServerLoad = async ({ params }) => {
    const user = await userRepo.findByUsername(params.username);

    if (!user) {
        error(404, 'Hmm...that doesn\'t seem right');
    }

    return {
        userData: {
            username: user.username,
            profilePic: user.getImageUrl(),
            desc: user.bio,
        }
    };
};