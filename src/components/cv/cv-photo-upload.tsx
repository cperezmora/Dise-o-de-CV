"use client";

import { useState, useCallback } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { Camera, X, RotateCcw } from "lucide-react";

interface CVPhotoUploadProps {
  currentPhoto: string;
  onPhotoChange: (photo: string) => void;
}

function getCroppedImg(imageSrc: string, pixelCrop: Area): Promise<string> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.src = imageSrc;
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = pixelCrop.width;
      canvas.height = pixelCrop.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) { reject(new Error("No ctx")); return; }

      ctx.drawImage(
        image,
        pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height,
        0, 0, pixelCrop.width, pixelCrop.height
      );

      resolve(canvas.toDataURL("image/jpeg", 0.9));
    };
    image.onerror = reject;
  });
}

export function CVPhotoUpload({ currentPhoto, onPhotoChange }: CVPhotoUploadProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const onCropComplete = useCallback((_croppedArea: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageSrc(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    try {
      const cropped = await getCroppedImg(imageSrc, croppedAreaPixels);
      onPhotoChange(cropped);
      setImageSrc(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = () => {
    onPhotoChange("");
    setImageSrc(null);
  };

  if (imageSrc) {
    return (
      <div className="space-y-2">
        <div className="relative h-40 rounded-lg overflow-hidden bg-muted">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="flex-1 h-1 accent-primary"
          />
          <div className="flex gap-1">
            <Button size="sm" variant="outline" onClick={() => setImageSrc(null)} className="h-7 text-xs">
              <X className="w-3 h-3 mr-1" /> Cancelar
            </Button>
            <Button size="sm" onClick={handleSave} className="h-7 text-xs">
              <RotateCcw className="w-3 h-3 mr-1" /> Recortar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {currentPhoto ? (
        <div className="relative group">
          <img
            src={currentPhoto}
            alt=""
            className="w-14 h-14 rounded-full object-cover border-2 border-border"
          />
          <button
            onClick={handleRemove}
            className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
          <Camera className="w-5 h-5 text-muted-foreground/50" />
        </div>
      )}
      <label className="cursor-pointer">
        <div className="text-xs text-primary hover:text-primary/80 font-medium">
          {currentPhoto ? "Cambiar foto" : "Subir foto"}
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <p className="text-[10px] text-muted-foreground mt-0.5">PNG, JPG · Cuadrado</p>
      </label>
    </div>
  );
}
