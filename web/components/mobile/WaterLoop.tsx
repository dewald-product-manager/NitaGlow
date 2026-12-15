import { asset } from '@/lib/site';

const STAGES = [
  { img: 'tilapia-school-900', t: 'Fish', p: 'Our tilapia provide the nutrient base.' },
  { img: 'farm-raft-team', t: 'Water', p: 'We test it, add precisely what each crop stage needs, and recirculate it.' },
  { img: 'cos-roots-900', t: 'Plants', p: 'Lettuce, herbs and greens grow on floating rafts and clean the water for the fish.' },
  { img: 'wash-line-900', t: 'Wash and pack', p: 'Leaves are washed, dried and packed on the farm in a high-care facility.' },
  { img: 'herbs-shelf-900', t: 'Shelf', p: 'Kept cold all the way to the store.' },
];

/** Phones only. How the farm grows, as one line from the tank to the store: it fills as the reader scrolls, and each stage
    comes up from grey as the line reaches it. */
export function WaterLoop() {
  return (
    <ol className="mx mx-loop">
      {STAGES.map((s) => (
        <li key={s.t}>
          <span className="mxl-ph"><img src={asset(`/assets/img/${s.img}.webp`)} alt="" loading="lazy" decoding="async" /></span>
          <div><h3>{s.t}</h3><p>{s.p}</p></div>
        </li>
      ))}
    </ol>
  );
}
