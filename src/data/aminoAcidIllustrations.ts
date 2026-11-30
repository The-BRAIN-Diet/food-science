import {translate} from '@docusaurus/Translate';
import type {LessonIllustration} from '../components/ScientificLesson';

const directory = '/img/lessons/amino-acid-journey';

export const aminoAcidIllustrations = {
  digestion: {
    label: translate({id: 'lesson.aminoAcids.art.digestion', message: 'Molecules pass toward the blood through intestinal villi.'}),
    src: `${directory}/digestion.webp`,
    overlays: [
      {text: translate({id: 'lesson.aminoAcids.foodProtein', message: 'Food protein'}), x: 17, y: 23, tone: 'molecule'},
      {text: translate({id: 'lesson.aminoAcids.intestinalVillus', message: 'Intestinal villus'}), x: 76, y: 35, tone: 'boundary'},
      {text: translate({id: 'lesson.aminoAcids.tracer', message: 'Stable isotope tracer'}), x: 26, y: 60, tone: 'molecule'},
    ],
  },
  circulation: {
    label: translate({id: 'lesson.aminoAcids.art.circulation', message: 'Red blood cells and molecular clusters move through a blood vessel.'}),
    src: `${directory}/circulation.webp`,
    overlays: [
      {text: translate({id: 'lesson.aminoAcids.bloodstream', message: 'Bloodstream'}), x: 25, y: 71, tone: 'blood'},
      {text: translate({id: 'lesson.aminoAcids.circulatingPool', message: 'Amino-acid pool'}), x: 62, y: 38, tone: 'molecule', arrows: [
        {direction: 'south', length: 24, offsetX: -3}, {direction: 'west', length: 20},
      ]},
    ],
  },
  barrier: {
    label: translate({id: 'lesson.aminoAcids.art.barrier', message: 'Transport proteins span the boundary between blood and brain tissue.'}),
    src: `${directory}/blood-brain-barrier.webp`,
    overlays: [
      {text: translate({id: 'lesson.aminoAcids.competitors', message: 'Competing amino acids'}), x: 24, y: 37, tone: 'molecule'},
      {text: translate({id: 'lesson.aminoAcids.lat1', message: 'LAT1 exchanger'}), x: 53, y: 58, tone: 'boundary'},
      {text: translate({id: 'lesson.aminoAcids.brainSide', message: 'Brain side'}), x: 82, y: 33, tone: 'brain'},
    ],
  },
  brain: {
    label: translate({id: 'lesson.aminoAcids.art.brain', message: 'Neurons and synapses are shown beside a blood vessel.'}),
    src: `${directory}/neuronal-utilisation.webp`,
    overlays: [
      {text: translate({id: 'lesson.aminoAcids.extracellular', message: 'Extracellular amino acids'}), x: 22, y: 34, tone: 'extracellular',
        arrows: [{direction: 'south', length: 23}]},
      {text: translate({id: 'lesson.aminoAcids.neuron', message: 'Neuron'}), x: 79, y: 15, tone: 'neuron',
        arrows: [{direction: 'south', length: 18}]},
      {text: translate({id: 'lesson.aminoAcids.astrocyte', message: 'Astrocyte'}), x: 34, y: 75, tone: 'astrocyte',
        arrows: [{direction: 'south', length: 12}]},
      {text: translate({id: 'lesson.aminoAcids.synapse', message: 'Synapse'}), x: 25, y: 65, tone: 'synapse',
        arrows: [{direction: 'east', length: 17}]},
      {text: translate({id: 'lesson.aminoAcids.release', message: 'Neurotransmitter release'}), x: 45, y: 45, tone: 'release',
        arrows: [{direction: 'south', length: 16}]},
    ],
  },
} satisfies Record<string, LessonIllustration>;
