import {createElement} from 'react';
import LessonLineChart, {type LessonLineChartProps} from '../components/LessonLineChart';
import {translate} from '@docusaurus/Translate';
import type {LessonIllustration, LessonTrainingPreview} from '../components/ScientificLesson';

const directory = '/img/lessons/amino-acid-journey';

export const aminoAcidIllustrations = {
  digestion: {
    label: translate({id: 'lesson.aminoAcids.art.digestion', message: 'Molecules pass toward the blood through intestinal villi.'}),
    src: `${directory}/digestion.webp`,
    overlays: [
      {text: translate({id: 'lesson.aminoAcids.foodProtein', message: 'Food protein'}), x: 17, y: 23, tone: 'molecule'},
      {text: translate({id: 'lesson.aminoAcids.intestinalVillus', message: 'Intestinal villus'}), x: 76, y: 35, tone: 'boundary'},
      {text: translate({id: 'lesson.aminoAcids.tracer', message: 'Stable isotope tracer'}), x: 26, y: 60, tone: 'molecule', compact: true, pointers: [
        {from: [25, 57], to: [23.5, 51.8]},
        {from: [35, 60], to: [54.8, 63.1]},
        {from: [32, 63], to: [78.3, 78.1]},
      ]},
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

// Plot coordinates reproduce the existing Table 2 chart and its SEM endpoints.
const wurtmanPlot = {
  xAxisLabel: translate({id: 'lesson.training.wurtman.time', message: 'Minutes after breakfast'}),
  yAxisLabel: translate({id: 'lesson.training.wurtman.ratio', message: 'Change in plasma Trp:LNAA (%)'}),
  xTicks: [[144, 0], [261, 40], [377, 80], [493, 120], [843, 240]],
  yTicks: [[73, '20'], [133, '10'], [193, '0'], [253, '−10'], [312, '−20'], [372, '−30'], [432, '−40']],
  series: [
    {
      label: translate({id: 'lesson.training.wurtman.legendCarbohydrate', message: 'Carbohydrate-rich (n=9)'}),
      points: [[144, 193], [261, 225, 190, 259], [377, 152, 121, 183], [493, 107, 73, 140], [843, 132, 97, 167]],
    },
    {
      label: translate({id: 'lesson.training.wurtman.legendProtein', message: 'Protein-rich (n=8)'}),
      points: [[144, 193], [261, 295, 259, 331], [377, 330, 297, 363], [493, 358, 323, 394], [843, 401, 364, 438]],
    },
  ],
} satisfies Omit<LessonLineChartProps, 'description'>;

export const wurtmanTrainingPreview = {
  headline: translate({id: 'lesson.training.wurtman.headline', message: 'Two breakfasts. Two very different biological responses.'}),
  photo: {
    src: `${directory}/waffles-breakfast.webp`,
    label: translate({id: 'lesson.training.wurtman.photo', message: 'Illustrative breakfast comparison: waffles and juice on the left, and eggs and a savoury breakfast on the right.'}),
  },
  plateLabels: [
    translate({id: 'lesson.training.wurtman.carbohydrate', message: 'Carbohydrate-rich'}),
    translate({id: 'lesson.training.wurtman.protein', message: 'Protein-rich'}),
  ],
  chart: {
    renderArtwork: label => createElement(LessonLineChart, {...wurtmanPlot, description: label}),
    label: translate({id: 'lesson.training.wurtman.chart', message: 'Change from baseline in the plasma ratio of tryptophan to competing large neutral amino acids at 0, 40, 80, 120 and 240 minutes. After the carbohydrate-rich breakfast (9 participants), the mean ratio dipped at 40 minutes, rose above baseline at 80 and 120 minutes, and stayed above baseline at 240 minutes. After the protein-rich breakfast (8 participants), the mean ratio fell at each time point. Error bars indicate standard errors of the mean.'}),
  },
  chartLegend: wurtmanPlot.series.map(series => series.label),
  citation: {
    label: translate({id: 'lesson.training.wurtman.citation', message: 'Wurtman et al. (2003), Table 2 · Mean ± SEM'}),
    href: '/docs/biological-targets/brs1/fm1/brs1-fm1-pm2-lat1-competitive-transport-modulation/#pm-ref-2',
  },
  question: translate({id: 'lesson.training.wurtman.question', message: 'Why might eating more protein reduce the relative availability of tryptophan for brain transport?'}),
  invitation: translate({id: 'lesson.training.wurtman.invitation', message: 'Discover the science behind this counterintuitive nutritional response.'}),
} satisfies LessonTrainingPreview;
