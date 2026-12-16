import {IMAGE_STORAGE_PATH, MAX_IMAGE_SIZE, ALLOWED_IMAGE_TYPES} from "$app/env/private"
import { createHash } from "node:crypto";
import { join } from "node:path";
import {access, writeFile, readFile} from "node:fs/promises"
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { ImageNotFoundError, ImageValidationError } from "../utils/errors";


type ImageFormat = (typeof ALLOWED_IMAGE_TYPES)[number]

const SHA256_HEX_REGEX = /^[a-f0-9]{64}$/

export interface ImageRepositoryOptions {
    storagePath: string,
    maxSize: number,
    allowedTypes: ImageFormat[],
    profileImageHeight: number,
    profileImageWidth: number,
    jpegQuality: number
}

export class ImageRepository {
    private readonly storagePath: string;
    private readonly maxSize: number;
    private readonly allowedTypes: ImageFormat[];
    private readonly profileImageHeight: number;
    private readonly profileImageWidth: number;
    private readonly jpegQuality: number;

    constructor(options: ImageRepositoryOptions) {
        this.storagePath = options.storagePath
        this.maxSize = options.maxSize
        this.allowedTypes = options.allowedTypes
        this.profileImageHeight = options.profileImageHeight
        this.profileImageWidth = options.profileImageWidth
        this.jpegQuality = options.jpegQuality

        mkdirSync(this.storagePath, {recursive:true}) // Creates store folder if one doesnt exist
    }

    async save(image: File): Promise<string> {
        // Dodati provjeru za velicinu slike
        this.validateFile(image)

        const inputBuffer = await this.toBuffer(image)

        const hash = this.computeHash(inputBuffer)
        const imagePath = this.getFilePath(hash)

        if (await this.exists(imagePath)) {
            return hash
        }

        const jpegBuffer = await this.convertToJpeg(inputBuffer)

        await this.safeWrite(imagePath, jpegBuffer)

        return hash
        
    }

    async get(hash: string): Promise<Buffer> {
        if (!SHA256_HEX_REGEX.test(hash)) {
            throw new ImageNotFoundError("Invalid image hash")
        }

        const imagePath = this.getFilePath(hash)
        return this.safeRead(imagePath)
    }

    private validateFile(image: File): void {
        // Not sure if this can happen
        if (!(image instanceof File)) {
            throw new ImageValidationError("Invalid upload")
        }
        
        if (image.size <= 0) {
            throw new ImageValidationError("Image is empty")
        }
        if (image.size > this.maxSize) {
            throw new ImageValidationError(`Image exceeds maximum size of ${this.maxSize} bytes`)
        }
        
        return
    }

    private async toBuffer(image:File):Promise<Buffer> {
        const arrayBuffer = await image.arrayBuffer()
        return Buffer.from(arrayBuffer)
    }

    private getFilePath(hash:string): string {
        return join(this.storagePath, `${hash}.jpeg`);
    }

    private computeHash(buffer:Buffer): string {
        return createHash("sha256").update(buffer).digest("hex")
    }

    private async convertToJpeg(inputBuffer: Buffer): Promise<Buffer> {
        const pipeline = sharp(inputBuffer, {
            limitInputPixels: 4096 * 4096, // Limits how large image can be after decompresion
            animated: false
        })
        
        const {format} = await pipeline.metadata().catch((err: Error) => {
            if (err.message.includes("exceeds pixel limit")) {
                throw new ImageValidationError("Input image exceeds pixel limit")

            }
            throw new ImageValidationError("Uploaded file is not a valid image")
        })

        if (!format || !this.allowedTypes.includes(format as ImageFormat)) {
            throw new ImageValidationError(`Unsupported image format: ${format}`)
        }
        
        return pipeline
            .rotate() // Important for images captured by phones
            .resize({
                width: this.profileImageWidth,
                height: this.profileImageHeight,
                fit: "cover"
            })
            .jpeg({
                quality: this.jpegQuality
            })
            .toBuffer()
            .catch(() => {
                throw new ImageValidationError("Image is corrupted")
            })
            
    }

    private async safeWrite(filePath: string, buffer: Buffer): Promise<void> {
        return writeFile(filePath, buffer, {flag:"wx"}).catch((err:NodeJS.ErrnoException)=> {
            if (err.code !== "EEXIST") throw err
        })
    }

    private async safeRead(filePath: string): Promise<Buffer> {
        return readFile(filePath).catch((err : NodeJS.ErrnoException) => {
            if (err.code === "ENOENT") {
                throw new ImageNotFoundError("Image not found")
            }
            throw err
        })
    }

    private async exists(path: string): Promise<boolean> {
        return access(path).then(
            () => true,
            () => false
        )
    }
}