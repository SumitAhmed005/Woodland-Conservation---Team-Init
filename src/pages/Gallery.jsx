/**
 * ================================================================================
 * File: Gallery.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations
 * Description: Photo gallery component displaying conservation area images with
 * upload functionality and Azure text-to-speech for accessibility.
 * ================================================================================
 */

import React, { useState, useRef, useEffect } from 'react';
import { IoClose, IoWarningOutline } from "react-icons/io5";
import Footer from "../layout/Footer";
import { useLanguage } from "../locales/LanguageContext";
import * as SpeechSDK from "microsoft-cognitiveservices-speech-sdk";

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

  // Text-to-speech state
  const [isSpeaking, setIsSpeaking] = useState(false);
  // Store alert message for API key configuration errors
  const [alertMessage, setAlertMessage] = useState(null);
  const [uploadErrors, setUploadErrors] = useState([]);
  const synthesizerRef = useRef(null);
  const playerRef = useRef(null);

  // ============================================================================
  // Azure Text-to-Speech Initialization
  // ============================================================================
  
  /**
   * Initialize Azure Speech SDK on component mount
   * Only initializes if API keys are present
   */
  useEffect(() => {
    try {
      const speechKey = import.meta.env.VITE_AZURE_SPEECH_KEY;
      const speechRegion = import.meta.env.VITE_AZURE_REGION;

      // Silently fail if keys missing - error shown when user clicks play
      if (!speechKey || !speechRegion) {
        return;
      }

      const speechConfig = SpeechSDK.SpeechConfig.fromSubscription(
        speechKey,
        speechRegion
      );
      speechConfig.speechSynthesisVoiceName = "en-US-JennyNeural";

      const player = new SpeechSDK.SpeakerAudioDestination();
      const audioConfig = SpeechSDK.AudioConfig.fromSpeakerOutput(player);

      const synthesizer = new SpeechSDK.SpeechSynthesizer(
        speechConfig,
        audioConfig
      );

      synthesizerRef.current = synthesizer;
      playerRef.current = player;

      return () => {
        if (synthesizerRef.current) synthesizerRef.current.close();
        synthesizerRef.current = null;
        playerRef.current = null;
      };
    } catch (error) {
      // Silently fail on initialization error - error shown when user clicks play
      console.error('Failed to initialize Azure Speech SDK:', error);
    }
  }, []); // Initialize once on mount

  // ============================================================================
  // Event Handlers
  // ============================================================================
  
  /**
   * Play header audio narration with error handling
   */
  const playHeaderAudio = () => {
    try {
      const speechKey = import.meta.env.VITE_AZURE_SPEECH_KEY;
      const speechRegion = import.meta.env.VITE_AZURE_REGION;

      // ============================================================================
      // TODO: REMOVE THIS SECTION ONCE API KEYS ARE CONFIGURED
      // This alert check can be removed after VITE_AZURE_SPEECH_KEY and VITE_AZURE_REGION
      // are properly set in environment variables (Netlify/Azure dashboard or .env file)
      // ============================================================================
      // Check if keys are missing or contain placeholder values
      const hasPlaceholderKeys = !speechKey || !speechRegion || 
        speechKey.toLowerCase().includes('keyhere') || 
        speechKey.toLowerCase().includes('your_azure') ||
        speechRegion.toLowerCase().includes('regionhere') ||
        speechRegion.toLowerCase().includes('your_azure');
      
      if (hasPlaceholderKeys) {
        setAlertMessage(t("audio.keysMissing"));
        setTimeout(() => setAlertMessage(null), 10000);
        return;
      }
      // ============================================================================
      // END OF SECTION TO REMOVE ONCE API KEYS ARE CONFIGURED
      // ============================================================================

      const synthesizer = synthesizerRef.current;
      const player = playerRef.current;
      // Verify synthesizer was initialized successfully
      if (!synthesizer) {
        setAlertMessage(t("audio.notInitialized"));
        setTimeout(() => setAlertMessage(null), 8000);
        return;
      }

      const text = 
        "Enchanting Forest Gallery. Discover the breathtaking beauty of forests and serene landscapes. " +
        "Feel free to add your favorite photos to enrich this gallery.";

      if (player) player.resume();

      setIsSpeaking(true);
      synthesizer.speakTextAsync(
        text,
        () => setIsSpeaking(false),
        (err) => {
          console.error("Speech error:", err);
          // Show alert immediately when WebSocket/API error occurs
          setAlertMessage(t("audio.playFailed"));
          setTimeout(() => setAlertMessage(null), 10000);
          setIsSpeaking(false);
        }
      );
    } catch (error) {
      console.error("Error playing audio:", error);
      setAlertMessage(t("audio.genericError"));
      setTimeout(() => setAlertMessage(null), 8000);
    }
  };

  /**
   * Stop audio playback immediately by pausing player
   */
  const stopHeaderAudio = () => {
    const player = playerRef.current;

    if (player) player.pause();

    setIsSpeaking(false);
  };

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
          {/* Display alert when API keys are missing or errors occur */}
          {alertMessage && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-400/50 bg-amber-50/90 p-3 text-xs text-amber-800 dark:border-amber-500/50 dark:bg-amber-900/90 dark:text-amber-200">
              <IoWarningOutline className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium">{t("audio.keysRequiredTitle")}</p>
                <p className="mt-1">{alertMessage}</p>
                <p className="mt-2 text-xs">{t("audio.configureHint")}</p>
              </div>
              <button
                onClick={() => setAlertMessage(null)}
                className="flex-shrink-0 text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-200"
                aria-label={t("audio.dismiss")}
              >
                <IoClose className="h-4 w-4" />
              </button>
            </div>
          )}
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">
              {t("gallery.title")}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {t("gallery.intro")}
            </p>

            {/* AUDIO BUTTONS */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={playHeaderAudio}
                className="px-4 py-2 rounded-full bg-emerald-600 text-white text-sm font-medium shadow hover:bg-emerald-700"
              >
                {t("audio.play")}
              </button>

              <button
                onClick={stopHeaderAudio}
                className="px-4 py-2 rounded-full bg-red-600 text-white text-sm font-medium shadow hover:bg-red-700"
              >
                {t("audio.stop")}
              </button>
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
