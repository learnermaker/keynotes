/**
 * Photographs used on slides. Every one has a verified file-level licence
 * (../../assets/collected/ATTRIBUTION_LINES.md) and is logged in
 * ../../assets/CAPTIONS_AND_ATTRIBUTION.md. Regenerate the files with `npm run photos`.
 * CC BY and CC BY-SA credits must stay visible on the slide.
 */
import atlas from '../assets/photos/atlas.jpg';
import optimus from '../assets/photos/optimus.jpg';
import titleEmptyCup from '../assets/photos/title-empty-cup.jpg';
import titleEmptyCupPhoto from '../assets/photos/title-empty-cup-photo.jpg';
import spot from '../assets/photos/spot.jpg';
import fanucWelding from '../assets/photos/fanuc-welding.jpg';
import fanucPharmacy from '../assets/photos/fanuc-pharmacy.jpg';
import shadowHand from '../assets/photos/shadow-hand.jpg';
import conformalGripper from '../assets/photos/conformal-gripper.jpg';
import robowmPlate from '../assets/photos/robowm-plate.jpg';
import robowmBanana from '../assets/photos/robowm-banana.jpg';
import cosmos3Frame1 from '../assets/photos/cosmos3-frame1.jpg';
import cosmos3Frame2 from '../assets/photos/cosmos3-frame2.jpg';
import cosmos3Frame3 from '../assets/photos/cosmos3-frame3.jpg';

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
  robowmPlate: {
    src: robowmPlate,
    alt: 'RoboWM-Bench, put on plate: three frames of a world-model video of a robot arm, beside the same actions executed in a reconstructed simulation; the first step passes, the next two fail.',
    credit: 'RoboWM-Bench figures: Jiang et al., CC BY-SA 4.0 (licence stated on the project page), cropped',
  },
  robowmBanana: {
    src: robowmBanana,
    alt: 'RoboWM-Bench, pick banana: the generated video shows the arm lifting the banana, but in the executed simulation the grasp fails after the first step.',
    credit: 'RoboWM-Bench figures: Jiang et al., CC BY-SA 4.0 (licence stated on the project page), cropped',
  },
  cosmos3Frame1: {
    src: cosmos3Frame1,
    alt: 'Cosmos 3 generated video frame 1: robot arm approaching an apple on a surface.',
    credit: 'NVIDIA Cosmos 3 project page, NVIDIA Open Model License',
  },
  cosmos3Frame2: {
    src: cosmos3Frame2,
    alt: 'Cosmos 3 generated video frame 2: robot arm grasping the apple.',
    credit: 'NVIDIA Cosmos 3 project page, NVIDIA Open Model License',
  },
  cosmos3Frame3: {
    src: cosmos3Frame3,
    alt: 'Cosmos 3 generated video frame 3: robot arm placing the apple on a plate.',
    credit: 'NVIDIA Cosmos 3 project page, NVIDIA Open Model License',
  },
  titleEmptyCup: {
    src: titleEmptyCup,
    alt: 'Line drawing: a hand lifts an empty orange mug higher than expected; a dashed outline below shows where the hand expected a full, heavy mug to be.',
    credit: 'Illustration generated with Gemini for this talk, December 2026, recoloured',
  },
  titleEmptyCupPhoto: {
    src: titleEmptyCupPhoto,
    alt: 'Photo-realistic image: a hand lifts an empty mug above its coaster at an office desk.',
    credit: 'Photo-realistic image generated with Gemini for this talk, December 2026',
  },
  optimus: {
    src: optimus,
    alt: 'A Tesla Optimus humanoid robot standing on a display stand, arms at its sides.',
    credit: 'Tesla Optimus, May 2024: photo Ulkl, public domain, cropped',
  },
} satisfies Record<string, Photo>;
