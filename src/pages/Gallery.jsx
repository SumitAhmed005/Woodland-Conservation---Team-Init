/**
 * ================================================================================
 * File: Gallery.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations
 * Modified by: Jazrel Bueno (Team Init) 2026 Fall - Integrated prerecorded narration
 * Description: Photo gallery component displaying conservation area images with
 * upload functionality and prerecorded audio narration for accessibility.
 * ================================================================================
 */

import React, { useState } from 'react';
import Footer from "../layout/Footer";
import { useLanguage } from "../locales/LanguageContext";
import NarrationButton from "../components/NarrationButton";

// ============================================================================
// Constants
// ============================================================================

// Reusable glass morphism styling
const glassPanel =
  "rounded-3xl border border-white/40 bg-white/60 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700/60 dark:bg-slate-900/55";
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB per file
const MAX_UPLOADS = 20;                // cap on user-added images
const DEFAULT_IMAGE_COUNT = 9;         // the built-in gallery images
const MAX_DIMENSION = 1600;            // resize limit in pixels
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
// Import default gallery images from assets folder
import image1 from '../assets/download-1.jpg';
import image2 from '../assets/download-2.jpg';
import image3 from '../assets/download-3.jpg';
import image4 from '../assets/download-7.jpg';
import image5 from '../assets/download-8.jpg';
import image6 from '../assets/download-9.jpg';
import image7 from '../assets/download-10.jpg';
import image8 from '../assets/download-11.jpg';
import image9 from '../assets/images-1.jpg';
import ImageAudioButton from "../components/ImageAudioButton";

// ============================================================================
// Gallery Component
// ============================================================================

/**
 * Gallery Component - Photo gallery with upload functionality
 * @returns {JSX.Element}
 */
// Checks the first bytes of the file, so a renamed non-image is rejected
const hasImageSignature = async (file) => {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const startsWith = (sig) => sig.every((b, i) => bytes[i] === b);

  return (
    startsWith([0xff, 0xd8, 0xff]) ||                  // JPEG
    startsWith([0x89, 0x50, 0x4e, 0x47]) ||            // PNG
    startsWith([0x47, 0x49, 0x46, 0x38]) ||            // GIF
    (startsWith([0x52, 0x49, 0x46, 0x46]) &&           // WebP: "RIFF"..."WEBP"
      bytes[8] === 0x57 && bytes[9] === 0x45 &&
      bytes[10] === 0x42 && bytes[11] === 0x50)
  );
};

// Decodes the image, resizes it, and re-exports it from a canvas.
// The canvas has no EXIF, so GPS/camera metadata is dropped.
const stripMetadata = async (file) => {
  const bitmap = await createImageBitmap(file); // throws if not a real image
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return { src: canvas.toDataURL("image/webp", 0.9), name: file.name };
};

const Gallery = () => {
  const { t } = useLanguage();
  // ============================================================================
  // State Management
  // ============================================================================

  // Gallery images - initialized with default images, can be extended with uploads
  const [images, setImages] = useState([
    { src: image1, name: 'Image 1' },
    { src: image2, name: 'Image 2' },
    { src: image3, name: 'Image 3' },
    { src: image4, name: 'Image 4' },
    { src: image5, name: 'Image 5' },
    { src: image6, name: 'Image 6' },
    { src: image7, name: 'Image 7' },
    { src: image8, name: 'Image 8' },
    { src: image9, name: 'Image 9' },
  ]);

  // Error messages shown after a rejected upload
  const [uploadErrors, setUploadErrors] = useState([]);

  // ============================================================================
  // Event Handlers
  // ============================================================================

  // 📸 Handle Image Upload
 const handleImageUpload = async (event) => {
  const files = Array.from(event.target.files);
  event.target.value = ""; // lets the same file be picked again

  const errors = [];
  const valid = [];
  const slotsLeft = MAX_UPLOADS - (images.length - DEFAULT_IMAGE_COUNT);

  for (const file of files) {
    if (valid.length >= slotsLeft) {
      errors.push(`Upload limit of ${MAX_UPLOADS} images reached.`);
      break;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      errors.push(`${file.name}: only JPG, PNG, WebP and GIF are allowed.`);
    } else if (file.size > MAX_FILE_SIZE) {
      errors.push(`${file.name}: larger than 5 MB.`);
    } else if (!(await hasImageSignature(file))) {
      errors.push(`${file.name}: not a valid image file.`);
    } else {
      valid.push(file);
    }
  }

  const results = await Promise.allSettled(valid.map(stripMetadata));

  const added = [];
  results.forEach((r, i) =>
    r.status === "fulfilled"
      ? added.push(r.value)
      : errors.push(`${valid[i].name}: could not be processed.`)
  );

  if (added.length) setImages((prev) => [...prev, ...added]);
  setUploadErrors(errors);
};

  return (
    <div className="flex flex-col gap-8 text-slate-800 dark:text-slate-100">

      {/* HEADER */}
      <header className={`${glassPanel} flex flex-col gap-5 md:flex-row md:items-center md:justify-between`}>
        <div className="space-y-2 pt-1">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">
              {t("gallery.title")}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {t("gallery.intro")}
            </p>

            {/* AUDIO BUTTONS */}
            <div className="flex gap-3 mt-4">
              <NarrationButton filename="gallery-intro.mp3" />
            </div>
          </div>
        </div>
      </header>

      {/* GALLERY GRID */}
      <section className={`${glassPanel} p-6`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105"
            >
              <img
                src={img.src}
                alt={img.name}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white text-lg font-semibold">{img.name}</p>
              </div>
              {/*Audio buttons*/}
              <div className="absolute bottom-3 right-3 z-20">
                <ImageAudioButton id={`gallery-${index +1}`} />
              </div>  
            </div>
          ))}
        </div>
      </section>

      {/* IMAGE UPLOAD */}
     <section className={`${glassPanel} p-6`}>
     <div className="text-center border-2 border-dashed border-white/60 dark:border-slate-700/60 p-6 rounded-2xl bg-white/40 dark:bg-slate-900/40">
    <p className="text-gray-700 dark:text-gray-300">{t("gallery.uploadHint")}</p>
    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
      JPG, PNG, WebP or GIF, up to 5 MB each.
    </p>

    <label className="mt-4 inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
      {t("gallery.uploadButton")}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        onChange={handleImageUpload}
        className="sr-only"
      />
    </label>

    {uploadErrors.length > 0 && (
      <ul role="alert" className="mt-4 space-y-1 text-sm text-red-700 dark:text-red-300">
        {uploadErrors.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
    )}
  </div>
</section>

      <Footer />
    </div>
  );
};

export default Gallery;