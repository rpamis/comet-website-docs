export const FooterHonors = ({ language = 'zh' }) => {
  const isEnglish = language === 'en';

  return (
    <div className="comet-home__footer-column comet-home__footer-honors">
      <h2>{isEnglish ? 'Honors' : '荣誉'}</h2>
      <a href="https://trendshift.io/repositories/38989" target="_blank" rel="noreferrer">
        <img
          src="https://trendshift.io/api/badge/repositories/38989"
          alt={
            isEnglish
              ? 'Comet on GitHub Trending via Trendshift'
              : 'Comet 的 GitHub Trending 上榜记录（Trendshift）'
          }
          width="250"
          height="55"
          loading="lazy"
          decoding="async"
          noZoom
        />
      </a>
      <a href="https://atomgit.com/rpamis/comet" target="_blank" rel="noreferrer">
        <img
          src="https://atomgit.com/rpamis/comet/star/new_badge.svg"
          alt={isEnglish ? 'Comet on AtomGit' : 'Comet 的 AtomGit 项目徽章'}
          width="250"
          height="54"
          loading="lazy"
          decoding="async"
          noZoom
        />
      </a>
    </div>
  );
};
