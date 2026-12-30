import Cards from './components/Cards';

const App = () => {
  const jobs = [
    {
      brandLogo:
        'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/330px-Google_%22G%22_logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
      name: 'Google',
      posted: '5 days ago',
      post: 'Frontend Developer',
      tag1: 'Full Time',
      tag2: 'Junior Level',
      pay: '$45/hour',
      location: 'Mumbai, India',
    },
    {
      brandLogo:
        'https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
      name: 'Amazon',
      posted: '10 days ago',
      post: 'Backend Developer',
      tag1: 'Full Time',
      tag2: 'Senior Level',
      pay: '$60/hour',
      location: 'Bangalore, India',
    },
    {
      brandLogo:
        'https://lookaside.fbsbx.com/elementpath/media/?media_id=597423292333741&version=1796847658',
      name: 'Meta',
      posted: '2 weeks ago',
      post: 'React Developer',
      tag1: 'Part Time',
      tag2: 'Junior Level',
      pay: '$40/hour',
      location: 'Hyderabad, India',
    },
    {
      brandLogo:
        'https://static.vecteezy.com/system/resources/thumbnails/068/764/266/small_2x/apple-computer-logo-black-gradient-iphone-icon-transparent-background-free-png.png',
      name: 'Apple',
      posted: '3 weeks ago',
      post: 'iOS Developer',
      tag1: 'Full Time',
      tag2: 'Senior Level',
      pay: '$65/hour',
      location: 'Pune, India',
    },
    {
      brandLogo:
        'https://static.vecteezy.com/system/resources/thumbnails/027/127/473/small/microsoft-logo-microsoft-icon-transparent-free-png.png',
      name: 'Microsoft',
      posted: '1 week ago',
      post: 'Software Engineer',
      tag1: 'Full Time',
      tag2: 'Junior Level',
      pay: '$50/hour',
      location: 'Mumbai, India',
    },
    {
      brandLogo:
        'https://static.vecteezy.com/system/resources/thumbnails/074/690/253/small_2x/netflex-text-icon-symbol-mark-img-illustration-free-png.png',
      name: 'Netflix',
      posted: '4 days ago',
      post: 'UI/UX Designer',
      tag1: 'Full Time',
      tag2: 'Senior Level',
      pay: '$70/hour',
      location: 'Bangalore, India',
    },
    {
      brandLogo: 'https://cdn.simpleicons.org/nvidia/76B900',
      name: 'NVIDIA',
      posted: '6 weeks ago',
      post: 'AI/ML Engineer',
      tag1: 'Full Time',
      tag2: 'Senior Level',
      pay: '$75/hour',
      location: 'Hyderabad, India',
    },
    {
      brandLogo:
        'https://storage.googleapis.com/dealroom-images-production/2026/05/25/1401d8515a44ac3039863eef4bb985f2.png',
      name: 'Adobe',
      posted: '2 days ago',
      post: 'Full Stack Developer',
      tag1: 'Part Time',
      tag2: 'Junior Level',
      pay: '$42/hour',
      location: 'Noida, India',
    },
  ];

  return (
    <div className="parent">
      {jobs.map(function (elem, idx) {
        return (
          <Cards
            key={idx}
            company={elem.name}
            post={elem.post}
            tag1={elem.tag1}
            tag2={elem.tag2}
            pay={elem.pay}
            brandLogo={elem.brandLogo}
            datePosted={elem.posted}
            location={elem.location}
          />
        );
      })}
    </div>
  );
};

export default App;
