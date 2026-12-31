import { card } from '../SpaceSection.jsx';
import { spaceData } from '../space/sections.js';

export default { title: 'Components' };
export const EventList = card(spaceData.componentCards, 'Event list', { use: 'Calendar and event rows with colour bars.', dos: ['bar colour by category', 'title 600 15'], donts: ['grey sub text smaller than spec'] });
export const Dropdown = card(spaceData.componentCards, 'Dropdown', { use: 'Expandable detail rows, panel only.', dos: ['no chevron or arrow', 'colon-free labels'], donts: ['arrows on dropdowns'] });
export const Tabs = card(spaceData.componentCards, 'Tabs', { use: 'Switching views inside one container.', dos: ['selected fill follows theme', 'slide and fade'], donts: ['separate containers per tab'] });
export const RubberSegment = card(spaceData.componentCards, 'Rubber segment', { use: 'Day Week Month Year style segmented control.', dos: ['stretch squash rebound .56s'], donts: ['capsule pill menu shape'] });
export const PillMenu = card(spaceData.componentCards, 'Pill Menu', { use: 'Top menu like Skills Library, squarish rounded rectangles.', dos: ['container radius 16, thumb radius 12', 'thumb slides .56s'], donts: ['fully round capsule ends'] });
export const OurJourney = card(spaceData.componentCards, 'Our Journey cinematic box', { use: 'Memories cinematic journey box.', dos: ['recolour per theme only'], donts: ['redesign per space'] });
export const ScrollTimePicker = card(spaceData.componentCards, 'Scroll Time Picker', { use: 'Material scroll time picker in Sarah colours and Geist.', dos: ['48 minimum targets', 'keyboard accessible', 'swap to input typing'], donts: ['Material date picker, use Sarah calendar'] });
export const ClockDialTimePicker = card(spaceData.componentCards, 'Clock Dial Time Picker', { use: 'Material clock dial time picker in Sarah colours and Geist.', dos: ['tap or drag hour then minute', '48 minimum targets'], donts: ['Material date picker, use Sarah calendar'] });
export const BottomSheet = card(spaceData.componentCards, 'Bottom Sheet', { use: 'Modal sheet with drag handle and scrim.', dos: ['drag down, scrim or Escape dismiss', 'clear the Muse main bar'], donts: ['covering main bar actions'] });
export const Switch = card(spaceData.componentCards, 'Switch', { use: 'On off setting.', dos: ['48 target', 'label beside'], donts: ['tiny tap target'] });
export const Checkbox = card(spaceData.componentCards, 'Checkbox', { use: 'Checked, unchecked and indeterminate choices.', dos: ['48 target', 'label colour same selected or not'], donts: ['greying the label when unchecked'] });
export const Slider = card(spaceData.componentCards, 'Slider', { use: 'Single and range values.', dos: ['drag, tap track, arrow keys'], donts: ['mouse only'] });
export const Snackbar = card(spaceData.componentCards, 'Snackbar', { use: 'Short message with optional action and close.', dos: ['auto, action or close dismiss', 'clear the Muse main bar'], donts: ['blocking the main bar'] });
export const TextField = card(spaceData.componentCards, 'Text Field', { use: 'Filled and outlined fields with floating label.', dos: ['supporting text readable 14px', 'focus error disabled states'], donts: ['tiny grey supporting text'] });
export const Weather = card(spaceData.componentCards, 'Weather', { use: 'Weather box Melbourne reuses instead of the hourly slider.', dos: ['temperature orange, precipitation blue fill, wind green, sun yellow', 'blue fill only, never blue text'], donts: ['claiming Kobra Pro code exact, it is a close match'] });
