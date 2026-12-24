import { Closing } from '../../components/business/Closing';
import { Hero } from '../../components/business/Hero';
import { Nav } from '../../components/business/Nav';
import { Plugins } from '../../components/business/Plugins';
import { Products } from '../../components/business/Products';
import { Profile } from '../../components/business/Profile';
import { Services } from '../../components/business/Services';

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Products />
        <Plugins />
        <Services />
        <Profile />
      </main>
      <Closing />
    </>
  );
}
