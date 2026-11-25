/* The three project marks, drawn as vectors so they can move: the Oribi drop with its leaves, the potato drop with its
   fries, the fish-feed drop with its fish. Each plays when its project is chosen or pointed at, then idles quietly. */
export type MarkId = 'farm' | 'potato' | 'fish';

const DROP: Record<MarkId, string> = {
  farm: 'M97.5 30.2C91 36 84 45 78 52.5C71 62 66 69 62 76.2C56 87 50 100 48.8 112.8L49.2 119.2C56 118.6 64 119.5 70.8 122C79 126 86 135 89.8 145C93 137 97 133 103.800 128C112 122 124 118.600 145.500 119.800C146.500 112 143 100 139.800 91.200C134 78 127 67 119.800 57.200C112 47 104 37 97.500 30.200Z',
  potato: 'M95 28C82 44 66 66 57 86C51 99 49 108 49 117C49 143 69 163 95 163C121 163 141 143 141 117C141 108 139 99 133 86C124 66 108 44 95 28Z',
  fish: 'M96 22C82 39 67 63 58 81C51 95 48 106 48 117C48 145 69 166 96 166C123 166 144 145 144 117C144 106 141 95 134 81C125 63 110 39 96 22Z',
};

export function Mark({ id, size = 28, className = '' }: { id: MarkId; size?: number; className?: string }) {
  return (
    <svg className={`mk mk-${id} ${className}`.trim()} viewBox="0 0 192 192" width={size} height={size} aria-hidden="true" focusable="false">
      <circle cx="96" cy="96" r="95" fill="#fff" />
      <clipPath id={`mkc-${id}`}><path d={DROP[id]} /></clipPath>
      <g className="mk-body">
        <path className="mk-drop" d={DROP[id]} fill="#2b8edb" />
        <g clipPath={`url(#mkc-${id})`}>
          <path className="mk-wave" d="M-60 78C-40 70 -20 86 0 78S40 70 60 78S100 86 120 78S160 70 180 78S220 86 240 78V190H-60Z" fill="#1878c6" opacity="0.55" />
          {id === 'potato' && (
            <g className="mk-fries" fill="#f7b52e" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round">
              <path style={{ '--f': 0 } as React.CSSProperties} d="M90 104C90 100 100 100 100 104V170H90Z" />
              <path style={{ '--f': 1 } as React.CSSProperties} d="M69 117C68 113 76 111 78 115L90 172H80Z" />
              <path style={{ '--f': 2 } as React.CSSProperties} d="M121 117C122 113 114 111 112 115L100 172H110Z" />
              <path style={{ '--f': 3 } as React.CSSProperties} d="M54 137C52 133 59 130 62 133L82 170H70Z" />
              <path style={{ '--f': 4 } as React.CSSProperties} d="M136 137C138 133 131 130 128 133L108 170H120Z" />
            </g>
          )}
          {id === 'fish' && (
            <>
              <g className="mk-bubbles" fill="#bfe2fb"><circle cx="66" cy="120" r="3.4" /><circle cx="72" cy="112" r="2.4" /><circle cx="62" cy="108" r="2" /></g>
              <g className="mk-fish">
                <path className="mk-tail" d="M116 124L136 107C132 118 132 130 137 141Z" fill="#f2b24a" />
                <path d="M64 124C71 113 83 107 97 107C108 108 116 114 121 124C116 133 108 139 97 141C83 141 71 135 64 124Z" fill="#f7c667" />
                <path d="M83 119C88 114 98 113 106 119" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" opacity="0.85" />
                <path className="mk-fin" d="M92 127C98 126 103 129 104 133C98 135 93 132 92 127Z" fill="#e89c2f" />
                <circle cx="76" cy="121" r="3.400" fill="#14527f" />
              </g>
            </>
          )}
        </g>
        <path className="mk-shine" d={id === 'farm' ? 'M64 106C66 92 74 78 84 64' : 'M63 112C65 96 74 80 84 66'} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      </g>
      {id === 'farm' && (
        <g fill="#62b02c">
          <path className="mk-leaf l" d="M45.200 123C48 132 53 139.500 59.200 145.800C66 151.500 76 152.800 84.800 149.800C78 141 70 133 60.200 128.800C70 130.500 79 138 87 146.500C85 138 78 129 71 125C63 121.500 54 121 45.200 123Z" />
          <path className="mk-leaf r" d="M146 123.500C139 121.600 126 121.500 116.500 124.200C108 127 101 134 96.200 140C92 147 90 152 89.200 156.200C93 152 97 147.500 101 143.800C108 138 116 133 125.800 130.200C115 136 104 144 92.500 159.500C100 162.500 111 162 123.800 156.500C133 151 141 140 146 123.500Z" />
        </g>
      )}
    </svg>
  );
}
