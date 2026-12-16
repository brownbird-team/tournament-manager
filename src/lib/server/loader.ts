import { db } from "./db";

// ENV file
import {
    IMAGE_STORAGE_PATH,
    MAX_IMAGE_SIZE,
    ALLOWED_IMAGE_TYPES,
    PROFILE_IMAGE_HEIGHT,
    PROFILE_IMAGE_WIDTH,
    JPEG_QUALITY
} from "$app/env/private"


// Plugins
import pluginRegistry from '#config/plugins.server.ts';

// Repositories
import { OAuthRequestRepository } from "./auth/oauth-request.repository";
import { OrganizationRepository } from "./organizations/organization.repository";
import { UserRepository } from "./users/user.repository";
import { UserConnectionRepository } from "./users/user-connection.repository";
import { UserSessionRepository } from "./users/user-session.repository";
import { ImageRepository } from "./images/image-repository";


// Services
import { AuthService } from "./auth/auth.service";
import { WidgetService } from "./widgets/widget.service";
import { UserService } from "./users/user.service";
import { OrganizationService } from "./organizations/organization.service";

// Repository instances
export const oAuthRequestRepo =
    new OAuthRequestRepository(db);

export const organisationRepo =
    new OrganizationRepository(db);

export const userRepo =
    new UserRepository(db);

export const userConnectionRepo =
    new UserConnectionRepository(db);
    
export const userSessionRepo =
    new UserSessionRepository(db);

export const imageRepo = 
    new ImageRepository({
        storagePath: IMAGE_STORAGE_PATH,
        maxSize: MAX_IMAGE_SIZE,
        allowedTypes: ALLOWED_IMAGE_TYPES,
        profileImageHeight: PROFILE_IMAGE_HEIGHT,
        profileImageWidth: PROFILE_IMAGE_WIDTH,
        jpegQuality: JPEG_QUALITY
    })

// Service instances
export const authService = new AuthService(
    pluginRegistry,
    userRepo,
    userConnectionRepo,
    oAuthRequestRepo,
    userSessionRepo,
);

export const widgetService = new WidgetService(
    authService,
    pluginRegistry,
    userConnectionRepo,
);

export const userService = new UserService(
    userRepo,
    userConnectionRepo,
    pluginRegistry,
    authService,
    imageRepo,
);

export const orgService = new OrganizationService(
    organisationRepo,
    imageRepo,
);
