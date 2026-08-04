export const optionGroups = {
  burger_size: {
    label: "Size",
    type: "single",
    choices: [
      { id: "bs1", label: "Single Patty", price: 0, default: true },
      { id: "bs2", label: "Double Patty", price: 3 },
      { id: "bs3", label: "Triple Patty", price: 6 },
    ],
  },

  burger_doneness: {
    label: "Doneness",
    type: "single",
    choices: [
      { id: "bd1", label: "Medium", price: 0, default: true },
      { id: "bd2", label: "Medium Well", price: 0 },
      { id: "bd3", label: "Well Done", price: 0 },
    ],
  },

  burger_extras: {
    label: "Extras",
    type: "multi",
    choices: [
      { id: "be1", label: "Extra Cheese", price: 1.5 },
      { id: "be2", label: "Bacon", price: 2 },
      { id: "be3", label: "Fried Egg", price: 1 },
      { id: "be4", label: "Jalapeños", price: 0.5 },
    ],
  },

  chicken_sauce: {
    label: "Sauce",
    type: "single",
    choices: [
      { id: "cs1", label: "Honey Mustard", price: 0, default: true },
      { id: "cs2", label: "Buffalo", price: 0 },
      { id: "cs3", label: "Ranch", price: 0 },
      { id: "cs4", label: "BBQ", price: 0 },
    ],
  },

  chicken_heat: {
    label: "Heat Level",
    type: "single",
    choices: [
      { id: "ch1", label: "Classic", price: 0, default: true },
      { id: "ch2", label: "Hot", price: 0.5 },
      { id: "ch3", label: "Extra Hot", price: 1 },
    ],
  },

  shake_size: {
    label: "Size",
    type: "single",
    choices: [
      { id: "ss1", label: "Regular", price: 0, default: true },
      { id: "ss2", label: "Large", price: 1.5 },
    ],
  },

  drink_size: {
    label: "Size",
    type: "single",
    choices: [
      { id: "ds1", label: "Small", price: 0, default: true },
      { id: "ds2", label: "Medium", price: 0.5 },
      { id: "ds3", label: "Large", price: 1 },
    ],
  },
};
