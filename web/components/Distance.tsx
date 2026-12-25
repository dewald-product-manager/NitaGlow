import { asset } from '@/lib/site';

/* Two journeys to the same shelf, on a relief map and as bars drawn to scale: about 1,600 km by road against 70 km.
   The map is NASA Blue Marble imagery shaded with open elevation data; its drawing units match the crop of the image. */
const BORDERS =
  'M953 -64L951 -60L950 -54L952 -50L955 -44L959 -39L962 -36L966 -29L970 -20L975 -13L991 4L992 10L994 16L1004 27L1006 31L1005 38L1015 61L1021 75L1027 77L1044 92L1060 103L1078 111L1091 116L1097 120L1101 123L1103 130L1105 142L1105 150L1119 150L1131 150L1135 152L1137 154L1136 159L1136 167L1137 173L1136 180L1135 188L1134 197L1136 201L1147 213L1152 221L1157 233L1160 237L1163 238L1173 240L1199 245L1215 249L1228 254L1234 255L1236 256L1237 258L1236 268L1236 271L1238 274L1240 277L1242 278L1252 279L1258 286L1262 289M811 -76L788 -71L755 -65L732 -60L705 -55L686 -52L664 -48L660 -48L654 -50L641 -51L625 -47L613 -46L604 -48L595 -51L587 -56L572 -58L550 -57L530 -58L510 -61L496 -63L487 -62L478 -63L469 -66L460 -71M953 -64L967 -60L975 -59L981 -61L989 -59L998 -51L1008 -50L1019 -55L1034 -53L1052 -46L1067 -44L1085 -51L1102 -69M811 -76L940 -76L953 -64M1407 306L1417 297L1428 285L1440 272L1452 259L1461 248L1475 234M1456 599L1455 593L1454 584L1459 572L1459 549L1459 541L1459 525L1459 506L1459 489L1459 474L1458 468L1456 464L1453 456L1450 440L1445 428L1439 420L1438 415L1436 410L1430 400L1426 394L1425 389L1425 377L1420 356L1417 340L1411 323L1408 312L1407 310L1407 306M953 -64L950 -64L926 -62L918 -58L898 -43L894 -45L889 -48L885 -49L876 -46L868 -41L858 -35L850 -29L848 -26L836 -14L832 -12L828 -11L826 -12L825 -17L817 -29L805 -45L802 -47L799 -48L790 -47L764 -42L742 -38L708 -32L672 -27L650 -23L630 -22L630 -6L630 26L630 59L630 91L631 124L631 157L631 189L631 222L631 255L631 270L630 273L619 273L594 273L572 273L555 273L555 293L555 316L555 339L555 363L555 386L555 410L555 433L555 457L555 481L556 499M556 501L556 536L556 573L556 610L556 647L556 685L556 722L556 760L556 798L556 810L548 810L532 815L522 821L518 828L512 833L505 834L502 838L503 844L500 849L494 852L484 851L470 846L452 845L430 847L414 846L405 841L395 838L384 837L378 835L365 831L362 825L361 820L357 814L357 810L360 807L360 802L358 795L355 791L350 791L347 789L345 783L342 779L335 774L326 777L322 782L319 790L317 794L316 801L315 805L313 810L310 812L308 811L303 813L293 821L290 824M556 499L556 501M1257 906L1261 895L1264 885L1264 880L1262 876L1260 871L1257 865L1254 864L1248 860L1239 853L1231 847L1224 838L1221 836L1213 830L1210 827L1208 823L1206 821L1203 822L1195 824L1177 832L1165 838L1156 846L1146 849L1139 852L1134 861L1128 870L1124 878L1121 881L1118 883L1116 888L1111 896L1106 902L1099 905L1091 909M1262 289L1263 289L1284 285L1302 288L1324 297L1344 300L1363 297L1379 297L1390 298L1400 301L1407 306M556 501L559 503L583 522L589 531L593 538L603 560L610 580L617 596L617 602L618 609L619 613L618 616L614 625L610 631L604 640L604 651L605 665L609 672L613 674L623 671L629 672L638 674L667 673L670 673L681 674L685 673L688 670L692 662L695 660L701 658L708 656L714 651L724 635L743 621L749 618L753 614L756 609L762 591L767 576L769 569L774 557L779 550L784 546L787 545L794 543L803 541L812 543L822 548L833 555L845 565L850 569L856 571L866 572L873 572L883 581L888 582L900 584L914 587L923 587L933 582L940 582L949 582L959 581L967 579L972 574L977 570L983 556L986 544L991 531L997 514L1000 502L1002 498L1011 494L1018 492L1038 487L1043 485L1046 479L1055 469L1066 461L1071 456L1082 417L1083 412L1090 402L1095 397L1098 397L1102 395L1107 389L1114 386L1121 385L1126 381L1128 375L1132 372L1138 372L1141 370L1142 367L1145 363L1151 360L1154 357L1154 353L1161 344L1175 329L1188 321L1200 320L1211 316L1222 312L1230 305L1235 296L1244 290L1262 289M1469 673L1475 673M1456 599L1454 600L1451 601L1433 591L1416 581L1414 581L1410 582L1401 589L1392 601L1387 611L1381 621L1370 637L1369 641L1369 654L1369 667L1370 669L1376 669L1380 680L1390 696L1406 707L1420 712L1441 713L1457 713L1456 701L1458 683L1460 671L1462 671L1466 672L1469 673L1469 673M1469 673L1468 646L1466 640L1464 632L1463 626L1465 621L1465 612L1465 604L1458 600L1456 599';
const WHK = { x: 337.4, y: 318.5 };
const OKA = { x: 324.9, y: 271.5 };
const JHB = { x: 1162.7, y: 619.7 };
const ROAD = `M${JHB.x} ${JHB.y}C1110 596 1060 590 1012 562S940 506 905 482 820 440 766 410 660 350 610 322 520 306 478 310 390 322 ${WHK.x} ${WHK.y}`;
const at = (p: { x: number; y: number }) => ({ left: `${((p.x - 150) / 1120) * 100}%`, top: `${((p.y - 130) / 640) * 100}%` });

const MAP_LABEL = 'Relief map of southern Africa: the road from Johannesburg to Windhoek, about 1,600 km, beside the 70 km from Okahandja';

export function Distance({ children }: { children?: React.ReactNode }) {
  return (
    <div className="distance reveal">
      <div className="dm-main">
        <header className="dm-head">
          <span className="dm-eyebrow">Global food supply</span>
          <h3>From a Namibian farm to <em>a city shelf.</em></h3>
          <p>How a short drive from Okahandja is growing one of Africa’s largest aquaponics harvests.</p>
        </header>
        <div className="dm-body">
          <span className="k">To a Windhoek shelf</span>
          <div className="dm-ratio">
            <div className="num"><span data-count="23">23</span><small>×</small></div>
            <p>closer to the shelf than produce trucked in from Johannesburg</p>
          </div>
          <dl className="dm-bars">
            <div className="far"><dt><b>Imported</b> from Johannesburg</dt><dd>about 1,600 km</dd><i aria-hidden="true" style={{ '--w': '100%' } as React.CSSProperties} /></div>
            <div className="near"><dt><b>Oribi</b> from Okahandja</dt><dd>70 km</dd><i aria-hidden="true" style={{ '--w': '4.375%' } as React.CSSProperties} /></div>
          </dl>
          <div className="dm-proof">
            <img src={asset('/assets/img/greenhouse-rows-900.webp')} srcSet={`${asset('/assets/img/greenhouse-rows-900.webp')} 900w, ${asset('/assets/img/greenhouse-rows.webp')} 1200w`} sizes="(max-width: 860px) 92vw, 340px" alt="Rows of green and red lettuce under the net house at the Okahandja farm" width={1200} height={675} loading="lazy" decoding="async" />
            <p><b>Grown and packed in Okahandja</b><span>A short drive up the road from the Windhoek shelf.</span></p>
          </div>
          <p className="note">Bars drawn to scale<span className="ph-hide">; the map route is indicative</span>. Distances as given by Oribi in trade press, November 2025.<span className="ph-hide"> Map: NASA Blue Marble, terrain USGS and NASA SRTM, borders Natural Earth.</span></p>
        </div>
      </div>
      <aside className="dm-side">
        {/* on phones the photograph and the map are one row of two cards (a deck); on wide screens this wrapper has no box of its own */}
        <div className="dm-deck" data-deck="" data-deck-label="The farm and the route">
        <div className="dm-cd dm-cd-pic">
          <figure className="dm-pic-m">
            <img src={asset('/assets/img/greenhouse-rows-900.webp')} alt="Rows of green and red lettuce under the net house at the Okahandja farm" width={900} height={506} loading="lazy" decoding="async" />
            <figcaption><b>Grown and packed in Okahandja</b><span>A short drive up the road from the Windhoek shelf.</span></figcaption>
          </figure>
        </div>
        <div className="dm-cd">
        <figure className="dm-map" role="img" aria-label={MAP_LABEL}>
          <div className="dm-in">
          <img src={asset('/assets/img/map-windhoek.webp')} alt="" width={1200} height={686} loading="lazy" decoding="async" />
          <svg viewBox="150 130 1120 640" preserveAspectRatio="none" aria-hidden="true">
            <path className="dm-border" d={BORDERS} />
            <path className="dm-road-bed" d={ROAD} pathLength={1} />
            <path className="dm-road" d={ROAD} pathLength={1} />
            <path className="dm-hop" d={`M${OKA.x} ${OKA.y}L${WHK.x} ${WHK.y}`} />
          </svg>
          <span className="dm-land" style={{ left: '13%', top: '62%' }}>Namibia</span>
          <span className="dm-land" style={{ left: '61%', top: '24%' }}>Botswana</span>
          <span className="dm-land" style={{ left: '46%', top: '80%' }}>South Africa</span>
          <span className="dm-pin far" style={at(JHB)}><i />Johannesburg</span>
          <span className="dm-pin near" style={at(OKA)}><i />Okahandja</span>
          <span className="dm-pin shelf" style={at(WHK)}><i />Windhoek</span>
          </div>
        </figure>
        <p className="dm-cap-m" aria-hidden="true">{MAP_LABEL}</p>
        </div>
        </div>
        {children && <div className="dm-foot">{children}</div>}
      </aside>
    </div>
  );
}
