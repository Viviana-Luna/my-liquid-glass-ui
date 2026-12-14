import { Carousel, CarouselIndicatorGroup, CarouselItem, CarouselPlayToggle, CarouselPrevious, CarouselViewport, createCarouselController, type CarouselItemState } from '@ui-sdk/react/carousel';
import { type ComponentProps, type ReactNode } from 'react';
import { type GlassMaterial } from './glass-layer';
export { createCarouselController };
export declare const CAROUSEL: {
    scale: number;
    dim: number;
    dot: number;
    bar: number;
    small: {
        dot: number;
        bar: number;
    };
    narrow: number;
    morph: string;
    slop: number;
    edge: string;
    blur: number;
    layers: number;
    bend: {
        push: number;
        reach: number;
        swell: number;
        swellReach: number;
        bow: number;
        depth: number;
        split: number;
    };
    watch: number;
    glide: number;
    arrive: {
        rise: number;
        spring: {
            omega: number;
            zeta: number;
        };
        part: number;
        icon: {
            from: number;
            to: number;
            scale: number;
            blur: number;
        };
    };
};
export type GlassCarouselProps = {
    children?: ReactNode;
    className?: string;
    slideSize?: string;
    height?: string;
} & Omit<ComponentProps<typeof Carousel>, 'children' | 'className' | 'render' | 'align' | 'slidesPerPage'>;
export type GlassCarouselSlidesProps = {
    children?: ReactNode;
    className?: string;
    contentClassName?: string;
    fade?: boolean | {
        edge?: string;
        blur?: number;
    };
    bend?: boolean | Partial<typeof CAROUSEL.bend>;
} & Omit<ComponentProps<typeof CarouselViewport>, 'children' | 'className' | 'render'>;
export type GlassCarouselItemProps = {
    children?: ReactNode | ((state: CarouselItemState) => ReactNode);
    className?: string;
} & Omit<ComponentProps<typeof CarouselItem>, 'children' | 'className' | 'render'>;
export type GlassCarouselControlsProps = {
    children?: ReactNode;
    className?: string;
} & Omit<ComponentProps<'div'>, 'children' | 'className'>;
type Disc = {
    className?: string;
    material?: GlassMaterial;
    tint?: number;
};
export type GlassCarouselIndicatorsProps = Disc & {
    count?: number;
    label?: (slide: number) => string;
} & Omit<ComponentProps<typeof CarouselIndicatorGroup>, 'children' | 'className' | 'render'>;
export type GlassCarouselStepProps = Disc & {
    children?: ReactNode;
} & Omit<ComponentProps<typeof CarouselPrevious>, 'children' | 'className' | 'render'>;
export type GlassCarouselPlayProps = Disc & {
    labels?: {
        play: string;
        pause: string;
    };
} & Omit<ComponentProps<typeof CarouselPlayToggle>, 'children' | 'className' | 'render'>;
export declare function GlassCarousel({ children, className, orientation, slideSize, height, controller, style, ...rest }: GlassCarouselProps): import("react").JSX.Element;
export declare function GlassCarouselSlides({ children, className, contentClassName, fade, bend, ...rest }: GlassCarouselSlidesProps): import("react").JSX.Element;
export declare function GlassCarouselItem({ children, className, ...rest }: GlassCarouselItemProps): import("react").JSX.Element;
export declare function GlassCarouselControls({ children, className, ...rest }: GlassCarouselControlsProps): import("react").JSX.Element;
export declare function GlassCarouselIndicators({ className, material, tint, count, label, ...rest }: GlassCarouselIndicatorsProps): import("react").JSX.Element;
export declare function GlassCarouselPlay({ className, material, tint, labels, ...rest }: GlassCarouselPlayProps): import("react").JSX.Element;
export declare function GlassCarouselPrevious({ children, className, material, tint, ...rest }: GlassCarouselStepProps): import("react").JSX.Element;
export declare function GlassCarouselNext({ children, className, material, tint, ...rest }: GlassCarouselStepProps): import("react").JSX.Element;
export default GlassCarousel;
