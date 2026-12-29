import Img from './Img.jsx';
import images from '../data/images.json';

// Landscape photos are cropped to 4:5, so they need a file about twice as wide as the tile.
const tileSizes = (name) =>
  images[name].width > images[name].height
    ? '(min-width: 1024px) 74vw, 111vw'
    : '(min-width: 1024px) 33vw, 50vw';

export default function LookbookTile({ shot }) {
  return (
    <figure className="group relative overflow-hidden rounded-[24px] border-2 border-bone/10">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Img
          name={shot.image}
          alt={shot.caption}
          sizes={tileSizes(shot.image)}
          className="h-full w-full transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-raw to-transparent px-3 pb-3 pt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/80">
        {shot.caption}
      </figcaption>
    </figure>
  );
}
