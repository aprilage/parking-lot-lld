export enum VehicleSize {
    Compact,
    Regular,
    Large
}

export class Vehicle {
    constructor(
        public licensePlate: string,
        public size: VehicleSize,
    ) { }
}