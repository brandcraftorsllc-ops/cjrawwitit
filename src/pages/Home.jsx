import BrandStory from '../sections/BrandStory.jsx';
import Community from '../sections/Community.jsx';
import DropAlerts from '../sections/DropAlerts.jsx';
import FitAndQuality from '../sections/FitAndQuality.jsx';
import Hero from '../sections/Hero.jsx';
import LatestDrop from '../sections/LatestDrop.jsx';
import ShopByCategory from '../sections/ShopByCategory.jsx';
import ShopTheLook from '../sections/ShopTheLook.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <LatestDrop />
      <ShopByCategory />
      <ShopTheLook />
      <FitAndQuality />
      <BrandStory />
      <Community />
      <DropAlerts />
    </>
  );
}
