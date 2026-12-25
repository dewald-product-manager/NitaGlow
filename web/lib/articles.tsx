import type { ReactNode } from 'react';

export type Article = {
  slug: string;
  kicker: string;
  title: string;
  titleEm: string;
  summary: string;
  date: string;
  read: string;
  image: string;
  /** real width of the smaller file (-900) */
  imageSmall: number;
  imageAlt: string;
  body: ReactNode;
  sources: { label: string; url: string }[];
};

export const articles: Article[] = [
  {
    slug: 'aquaponics-explained',
    kicker: 'How it works',
    title: 'Aquaponics, explained',
    titleEm: 'without the hype.',
    summary:
      'Fish, bacteria and plants sharing one body of water. Why the method suits a dry country, what fish cannot supply on their own, and why most commercial systems struggle.',
    date: 'November 2026',
    read: '5 minute read',
    image: '/assets/img/raft-red.webp',
    imageSmall: 1200,
    imageAlt: 'A raft of red oak lettuce seedlings floating on the water in an Oribi greenhouse bay',
    body: (
      <>
        <p className="first">
          Aquaponics is often sold as a closed loop that runs itself: the fish feed the plants, the plants clean the
          water, and the farmer collects the lettuce. The idea is sound. The reality, at commercial scale, takes rather
          more work, and that work is where a farm either holds a retail specification or does not.
        </p>
        <h2>Three living systems in one</h2>
        <p>
          An aquaponic farm combines aquaculture, raising fish, with hydroponics, growing plants without soil. The two
          share the same water. Fish produce ammonia, which is toxic to them in quantity. Bacteria living on every wet
          surface in the system convert that ammonia into nitrate, a process called nitrification. Nitrate is a form of
          nitrogen plants take up readily, so the plants feed on it and, in doing so, return cleaner water to the fish.
        </p>
        <p>
          The FAO’s technical guide to the method describes it as an integrated approach to the efficient and
          sustainable intensification of agriculture. In practice, that means three populations to keep healthy at
          once: the fish, the bacteria and the crop. Each has its own ideal temperature, pH and oxygen level, and they
          do not quite agree.
        </p>
        <h2>Why it suits a dry country</h2>
        <p>
          Soil-less growing uses a fraction of the water that field farming needs, because water is recirculated rather
          than lost to the ground and to evaporation from open fields. In a country where rainfall is low and
          unreliable, that matters more than almost anything else. At Oribi, we estimate our system uses up to 90% less
          water than growing the same crop in a field, and roof rainwater supplies the system.
        </p>
        <p>
          Growing under cover helps in the same way. The greenhouse shades the crop from the hardest sun, keeps out
          wind and dust, and lets a farm plant to a fixed weekly programme in summer and winter.
        </p>
        <h2>What the fish cannot supply</h2>
        <p>
          Here is the part the brochures leave out. Fish waste supplies plenty of nitrogen, but it is short of some of
          the other nutrients a leafy crop needs to grow quickly and look right on a shelf. Deficiencies show up as pale
          leaves, brown edges and slow growth, which is fine in a backyard system and unacceptable to a retail buyer.
        </p>
        <p>
          Commercial growers therefore treat the fish as the nutrient base, not the whole diet. The water is tested,
          and the grower adds precisely what each crop stage needs. Small, regular water changes keep the balance
          steady. It is less romantic than the closed-loop story, and it is the reason a farm can harvest lettuce to the
          same specification week after week.
        </p>
        <h2>Why many projects struggle</h2>
        <p>
          The FAO is plain about the drawbacks: aquaponics is complicated and requires substantial start-up costs, and
          the extra production has to pay for the cost of integrating two systems. It recommends a full business plan,
          covering economic, environmental, social and logistical questions, before anyone builds at scale.
        </p>
        <p>
          The projects that fail tend to fail for the same reasons: they rely on the fish to do everything, they do not
          measure the water often enough, and they have no buyer lined up for the volume they grow. The ones that work
          run on data, sell to a programme, and treat the method as a tool rather than the headline.
        </p>
        <blockquote>Aquaponics is the method, not the headline. What a buyer cares about is the lettuce, every week.</blockquote>
      </>
    ),
    sources: [
      {
        label:
          'Somerville, C. and others (2014). Small-scale aquaponic food production: integrated fish and plant farming. FAO Fisheries and Aquaculture Technical Paper 589.',
        url: 'https://openknowledge.fao.org/items/56712861-9706-4b04-b86d-b0778a903b23',
      },
    ],
  },
  {
    slug: 'distance-and-freshness',
    kicker: 'Supply and freshness',
    title: 'Why the distance to the shelf',
    titleEm: 'decides the salad.',
    summary:
      'A lettuce keeps breathing after it is cut, and warmth makes it breathe faster. What that means for produce trucked 1,600 kilometres, and for produce grown 70 kilometres away.',
    date: 'November 2026',
    read: '4 minute read',
    image: '/assets/img/spring-onions.webp',
    imageSmall: 900,
    imageAlt: 'Spring onions being bunched by hand at harvest at the Okahandja farm',
    body: (
      <>
        <p className="first">
          A head of lettuce does not stop living when it is cut. It keeps respiring, using up its own sugars and water,
          and every hour between the field and the fridge at home is taken out of its shelf life. That simple fact
          explains why distance matters so much for fresh produce, and why local supply changes what a shopper takes
          home.
        </p>
        <h2>Cold slows the clock</h2>
        <p>
          Postharvest researchers at the University of California, Davis, put numbers on it. Crisphead lettuce stored
          at 0°C keeps for three to four weeks. At 5°C, that falls to about two weeks. The reason is respiration: at
          0°C, the lettuce gives off 3 to 8 ml of carbon dioxide per kilogram per hour; at 20°C, it is 25 to 30 ml.
          Put simply, a lettuce left warm ages several times faster than one kept cold.
        </p>
        <p>
          That is why the cold chain matters as much as the growing. Leaves are washed, dried and cooled quickly after
          harvest, then kept cold through packing, storage, transport and the shop floor. Every break in that chain
          costs days.
        </p>
        <h2>Distance is time</h2>
        <p>
          Much of the fresh produce on Namibian shelves has historically come by road from South Africa, often from
          more than a thousand kilometres away. From Johannesburg, Windhoek is roughly 1,600 kilometres by road. That
          is days of travel, loading and handling before a lettuce reaches the shelf, with every change of truck or
          warehouse another chance for the temperature to slip.
        </p>
        <p>
          The Okahandja farm is 70 kilometres from Windhoek. Produce is cut and packed on the farm, is on its way to the shelf the
          same day it is packed, and stays in the cold chain from harvest to delivery. The shopper gets the days back: fresher on arrival, and fresher
          for longer at home.
        </p>
        <h2>Why it matters beyond the salad</h2>
        <p>
          Namibia has long relied on imports for a large share of its fresh produce. Through its Market Share
          Promotion scheme, the Namibian Agronomic Board requires importers to buy a share of their horticultural
          produce from local growers, currently set at 47%. Schemes like this only work if local farms can supply to a
          retail standard, in volume, every week of the year.
        </p>
        <p>
          That is the gap local controlled-environment farming fills. Shorter journeys mean fresher food, less waste
          and less money spent moving water-heavy leaves across a border. They also mean jobs and skills stay in the
          country that eats the food.
        </p>
        <blockquote>Seventy kilometres instead of sixteen hundred. The difference is days, and you can taste it.</blockquote>
      </>
    ),
    sources: [
      { label: 'UC Davis Postharvest Research and Extension Center. Lettuce, crisphead: produce facts.', url: 'https://postharvest.ucdavis.edu/fr/node/8096' },
      { label: 'Namibian Agronomic Board. Market Share Promotion.', url: 'https://www.nab.com.na/horticulture/market-share-price/' },
      { label: 'HortiDaily (November 2025). Namibian aquaponics group geared for regional expansion.', url: 'https://www.hortidaily.com/article/9786653/namibian-aquaponics-group-geared-for-regional-expansion' },
    ],
  },
];

export function articleBySlug(slug: string): Article {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`Unknown article ${slug}`);
  return a;
}
