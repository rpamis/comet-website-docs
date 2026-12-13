export const ContributorWall = ({ firstCommitLabel }) => {
  // rpamis/comet master at 0c779fb0, ordered by first commit or explicit AI credit (UTC).
  // AI entries link to the first "Generated with" (Qoder) or "Co-authored-by" credit.
  const contributors = [
    ['benym', 38175888, '2026-05-14'],
    ['Qoder', '/img/platforms/coding/qoder.svg', '2026-05-15', '09a9cc675ec39416e314f9a344fba3c493c010ad'],
    ['Claude', '/img/platforms/coding/claude-code.svg', '2026-05-17', '0a21951a547c0da19c5732e0df8259b095a1ace3'],
    ['kathy32', 41577796, '2026-05-28'],
    ['felanny', 27599714, '2026-05-28'],
    ['Gemini Code Assist', '/img/platforms/coding/gemini.svg', '2026-05-28', '11e4d11d70ebaf7c0a3e9f4ba3a89cc2d98394b1'],
    ['Joechan11', 44771764, '2026-05-28'],
    ['bevishe', 38179390, '2026-05-29'],
    ['gleami', 29190336, '2026-05-29'],
    ['ddddddddwp', 130284773, '2026-06-04'],
    ['qiansanyu', 284300798, '2026-06-05'],
    ['Ninzero', 20299935, '2026-06-08'],
    ['Codex', '/img/platforms/coding/codex.svg', '2026-06-08', 'caf0f38604d02429c37ff3df58bea4d676307ab1'],
    ['1919chichi', 172275285, '2026-06-16'],
    ['21307369', 47931342, '2026-06-17'],
    ['ScWen7', 22461932, '2026-06-25'],
    ['LeoYang06', 18021614, '2026-07-01'],
    ['googs1025', 86391540, '2026-07-08'],
    ['hottaiger', 17294386, '2026-07-15'],
    ['Cursor', '/img/platforms/coding/cursor.svg', '2026-07-15', '7ec698d2752964becacc8a6c7b6c1cec4a295d71'],
    ['mouyase', 7844572, '2026-07-29'],
    ['baobaolaodie', 259001092, '2026-08-04'],
    ['jiashuai123', 20734746, '2026-08-16'],
    ['LDmoxeii', 117140741, '2026-08-17'],
    ['mayzhaoyu', 26018762, '2026-08-19'],
    ['jwang513', 144866529, '2026-08-19'],
    ['abmn614', 7566154, '2026-09-02'],
    ['791774452', 66341817, '2026-09-04'],
    ['Manus-DH', 79749265, '2026-09-12'],
    ['theshasha', 297574561, '2026-09-12'],
    ['RicardoZengg', 66546978, '2026-09-21'],
    ['Jakeyhb', 43746786, '2026-10-01'],
    ['poco0222', 268819232, '2026-10-30'],
    ['Jin-H', 16933180, '2026-11-05'],
    ['bardrop', 100354790, '2026-11-16'],
    ['nabeelbaghoor', 60441195, '2026-11-18'],
    ['acooler15', 19186382, '2026-11-30'],
    ['xy3xy3', 25221048, '2026-11-30'],
    ['Christian-Sidak', 61099993, '2026-12-13'],
  ];

  return (
    <ol className="comet-home__contributors-list" role="list">
      {contributors.map(([name, avatar, firstCommit, commit]) => (
        <li key={name}>
          <a
            className="comet-home__contributor"
            href={commit ? `https://github.com/rpamis/comet/commit/${commit}` : `https://github.com/${name}`}
            aria-label={`${commit ? name : `@${name}`} · ${firstCommitLabel} ${firstCommit}`}
          >
            <span aria-hidden="true">{name[0].toUpperCase()}</span>
            <img
              className={commit ? "comet-home__contributor-logo" : undefined}
              src={commit ? avatar : `https://avatars.githubusercontent.com/u/${avatar}?s=112`}
              width="56"
              height="56"
              alt=""
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              noZoom
              onError={(event) => { event.currentTarget.hidden = true; }}
            />
            <span className="comet-home__contributor-details" aria-hidden="true">
              <span translate="no">{commit ? name : `@${name}`}</span>
              <time dateTime={firstCommit}>{firstCommit}</time>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
};
