import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export interface ProjectImage {
  src: string;
  caption: string;
}

interface ProjectGalleryProps {
  name: string;
  images: ProjectImage[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectGallery = ({ name, images, open, onOpenChange }: ProjectGalleryProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!api) return;

    const handleSelect = () => setCurrent(api.selectedScrollSnap());
    handleSelect();
    api.on("select", handleSelect);
    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  const controlClass =
    "h-10 w-10 border-slate-600 bg-slate-800 text-white hover:bg-slate-700 hover:text-white";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onOpenAutoFocus={() => {
          openerRef.current = document.activeElement as HTMLElement | null;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          openerRef.current?.focus();
        }}
        className="w-[min(94vw,1060px,calc((100dvh-10rem)*4/3))] max-w-none rounded-xl border-slate-700 bg-slate-900 p-4 text-white"
      >
        <DialogTitle className="pr-8">{name}</DialogTitle>
        <DialogDescription className="sr-only">
          {name} app screens. Use the arrow keys to move between images.
        </DialogDescription>

        <Carousel setApi={setApi} opts={{ loop: true }} className="min-w-0">
          <CarouselContent>
            {images.map((image) => (
              <CarouselItem key={image.src}>
                <img
                  src={image.src}
                  alt={`${name}: ${image.caption}`}
                  width={1600}
                  height={1200}
                  className="aspect-[4/3] h-auto w-full rounded-lg bg-slate-800 object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-sm text-slate-300" aria-live="polite">
              {images[current]?.caption} ({current + 1} of {images.length})
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className={controlClass}
                aria-label="Previous image"
                onClick={() => api?.scrollPrev()}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className={controlClass}
                aria-label="Next image"
                onClick={() => api?.scrollNext()}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Carousel>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectGallery;
