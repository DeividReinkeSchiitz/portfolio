import type { Reading } from "../readingPlan";

const sky = {
  promise: "#aaa6f2", path: "#ffcd86", rest: "#ffae8a", seed: "#a9e5d6", light: "#8278db",
};

const ReadingCover = ({ reading }: { reading: Reading }) => (
  <svg viewBox="0 0 360 152" fill="none" aria-hidden="true">
    <rect width="360" height="152" fill={sky[reading]} />
    <circle cx="248" cy="69" r="44" fill="#ffedb5" />
    <g stroke="#fff8dc" opacity=".75">
      <circle cx="248" cy="69" r="54" />
      <circle cx="248" cy="69" r="65" />
      <path d="M20 49h65m-37-7h61m188-9h48" strokeWidth="2.5" strokeLinecap="round" />
    </g>
    {reading === "promise" && (
      <g strokeWidth="9">
        <path d="M36 112a87 87 0 0 1 174 0" stroke="#ffae8a" />
        <path d="M45 112a78 78 0 0 1 156 0" stroke="#ffdf9a" />
        <path d="M54 112a69 69 0 0 1 138 0" stroke="#9ce6da" />
      </g>
    )}
    <path d="M0 76Q57 37 142 79T286 78T360 58V152H0Z" fill="#8574b6" />
    <path d="M0 97Q45 68 109 92T237 87T360 79V152H0Z" fill="#4c4d9b" />
    {reading === "rest" || reading === "light" ? (
      <>
        <path d="M0 94H360V152H0Z" fill="#686dd0" />
        <path d="M208 100h83m-68 7h51m-62 8h78m-63 7h39m-22 7h18" stroke="#ffdb9c" strokeWidth="3" strokeLinecap="round" />
        {reading === "rest" ? (
          <g>
            <path d="M116 111h70l-13 12h-43zM150 106V47h3v59Z" fill="#1e2452" />
            <path d="M147 57v47h-31z" fill="#fff5d6" />
            <path d="M156 70v34h23z" fill="#ffcd86" />
          </g>
        ) : (
          <g>
            <path d="m98 48 93-25v48z" fill="#fff6b7" opacity=".6" />
            <path d="M67 113 77 51h20l9 62Z" fill="#fffbf1" />
            <path d="M72 36h30v17H72z" fill="#1e2452" />
            <path d="M77 41h20v7H77z" fill="#ffce82" />
            <path d="m70 36 17-12 17 12zm5 32h25l2 14H73Z" fill="#ef8568" />
          </g>
        )}
        <path d="M0 90q66-3 107 25t82 37H0ZM360 96q-51 5-85 56h85Z" fill="#242658" />
      </>
    ) : (
      <>
        <path d="M0 106Q97 76 192 114T360 90V152H0Z" fill="#292c6b" />
        <path d="M0 129Q102 158 217 120t143-10v42H0Z" fill="#18736e" />
        {reading === "path" && <path d="M257 105q-96 6-83 19t-34 28H70q115-13 93-26t94-21Z" fill="#ffe2a5" />}
        {reading === "seed" && (
          <g fill="#20816f" stroke="#193d50" strokeWidth="3" strokeLinejoin="round">
            <path d="M135 113V64q8-30 46-34-1 31-46 42m0 14q-6-36-50-38 7 40 50 38" />
            <path d="m135 86-34-26m34 12 31-28" />
          </g>
        )}
      </>
    )}
  </svg>
);

export default ReadingCover;
