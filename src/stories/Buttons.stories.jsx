import { card } from '../SpaceSection.jsx';
import { spaceData } from '../space/sections.js';

export default { title: 'Buttons' };
export const Primary = card(spaceData.buttonCards, 'Medium purple button', { use: 'Main action in a space, colour follows the main colour theme.', dos: ['solid theme colour', 'radius 8, min-height 48', 'wrap or long'], donts: ['gradient', 'black except white/black theme', 'blue text'] });
export const Secondary = card(spaceData.buttonCards, 'Light purple button', { use: 'Second action beside primary.', dos: ['solid light theme colour', 'radius 8, min-height 48'], donts: ['gradient', 'competing with primary'] });
export const Gradient = card(spaceData.buttonCards, 'Gradient button', { use: 'Restaurants map List / Filters floating chrome only.', dos: ['map chrome only'], donts: ['general buttons'] });
export const SmallGreyOutline = card(spaceData.buttonCards, 'Small grey outline button', { use: 'Quiet utility actions like Pull, Push, Expand all.', dos: ['small utility actions'], donts: ['main actions', 'small grey text elsewhere'] });
export const FilterTabs = card(spaceData.buttonCards, 'Filter tabs', { use: 'Filtering a list, gradient outline or solid per space.', dos: ['one selected state clear', 'Poppins in filter tabs'], donts: ['caps or letter-spacing'] });
