/**
 * Photographs used on slides. Every one has a verified file-level licence
 * (../../assets/collected/ATTRIBUTION_LINES.md) and is logged in
 * ../../assets/CAPTIONS_AND_ATTRIBUTION.md. Regenerate the files with `npm run photos`.
 * CC BY and CC BY-SA credits must stay visible on the slide.
 */
import atlas from '../assets/photos/atlas.jpg';
import spot from '../assets/photos/spot.jpg';
import fanucWelding from '../assets/photos/fanuc-welding.jpg';
import fanucPharmacy from '../assets/photos/fanuc-pharmacy.jpg';
import shadowHand from '../assets/photos/shadow-hand.jpg';
import conformalGripper from '../assets/photos/conformal-gripper.jpg';

export interface Photo {
  src: string;
  alt: string;
  /** Short credit shown on the slide. */
  credit: string;
}

export const PHOTOS = {
  atlas: { src: atlas, alt: 'The 2013 DARPA Atlas humanoid robot, standing, front view.', credit: 'Atlas (2013): DARPA, public domain' },
  spot: { src: spot, alt: 'A Spot quadruped robot walking on a conference stage.', credit: 'Spot: Web Summit, CC BY 4.0' },
  fanucWelding: { src: fanucWelding, alt: 'A line of six-axis FANUC welding robots in a factory.', credit: 'Welding line: Phasmatisnox, CC BY 3.0' },
  fanucPharmacy: { src: fanucPharmacy, alt: 'A small FANUC arm inside an enclosed pharmacy cell, filling prescriptions.', credit: 'Pharmacy cell: Caleb F. Butler, US Air Force, public domain' },
  shadowHand: {
    src: shadowHand,
    alt: 'The Shadow dexterous hand holding a light bulb; bundles of tendons run down its forearm.',
    credit: 'Shadow Hand: Richard Greenhill and Hugo Elias, Shadow Robot Company, CC BY-SA 3.0, resized',
  },
  conformalGripper: {
    src: conformalGripper,
    alt: 'A conformal gripper made of many small sliding pins, which have taken the shape of a pencil pressed into them.',
    credit: 'Conformal gripper (John Vranish, NASA): photo Chris Gunn, public domain',
  },
} satisfies Record<string, Photo>;
