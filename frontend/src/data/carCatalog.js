// [brand, model, year, example price per day in TND]
export const CARS = [
    ['Kia', 'Picanto', 2024, 90], ['Dacia', 'Sandero', 2024, 100], ['Renault', 'Clio', 2024, 120],
    ['Peugeot', '208', 2024, 125], ['Hyundai', 'i20', 2023, 115], ['Toyota', 'Yaris', 2024, 130],
    ['Volkswagen', 'Polo', 2023, 135], ['Volkswagen', 'Golf', 2024, 180], ['Dacia', 'Duster', 2024, 170],
    ['Peugeot', '3008', 2024, 240], ['Hyundai', 'Tucson', 2024, 230], ['Kia', 'Sportage', 2024, 230],
].map(([brand, model, year, pricePerDay]) => ({ brand, model, year, pricePerDay }));
