import React, { useState } from 'react';
import FadeInImage from './Gallery/FadeInImage';
import LightBox from './Gallery/LightBox';
import { Drawings, Photos, GalleryImage, GalleryImageDetail } from './Gallery/GalleryImages';
import '../../css/off-hours.css';

type Group = { title: string; images?: GalleryImage[] };

const GROUPS: Group[] = [
    { title: 'Artwork', images: Drawings },
    { title: 'Photography', images: Photos },
    { title: 'Woodworking' },
    { title: 'Mead Making' },
];

function OffHours() {
    const [open, setOpen] = useState<GalleryImageDetail | null>(null);

    return (
        <div className="page">
            {open && (
                <LightBox
                    src={open.src}
                    preloadSrc={open.preload}
                    width={open.width}
                    height={open.height}
                    caption={open.caption}
                    offsetHeight={true}
                    onClose={() => setOpen(null)}
                />
            )}
            <h1 className="page__title">Off Hours<span className="page__dot">.</span></h1>
            {GROUPS.map((group, i) => (
                <section className="page__group" key={group.title}>
                    <h2 className="section-label">
                        <span className="section-label__num">{String(i + 1).padStart(2, '0')}</span>
                        {group.title}
                        {group.images && <span className="off-hours__count">{group.images.length}</span>}
                    </h2>
                    {group.images ? (
                        <div className="off-hours__grid">
                            {group.images.map((img) => (
                                <FadeInImage
                                    key={img.src}
                                    src={img.src}
                                    preloadSrc={img.preload}
                                    width={img.width}
                                    height={img.height}
                                    onClick={() => setOpen(img.big)}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="off-hours__soon">Content coming soon.</p>
                    )}
                </section>
            ))}
        </div>
    );
}

export default OffHours;
