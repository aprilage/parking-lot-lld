import { Vehicle } from "./Vehicle";

export enum SpotSize { Compact, Regular, Large } // 0, 1, 2

export class Spot {
    private parkedVehicle: Vehicle | null = null;

    constructor(
        public readonly size: SpotSize,
        public readonly spotId: string
    ) { }

    isAvailable(): boolean {
        return this.parkedVehicle === null;
    }

    canFit(vehicle: Vehicle): boolean {
        return this.size >= vehicle.size;
    }

    park(vehicle: Vehicle): boolean {
        if (!this.isAvailable() || !this.canFit(vehicle)) return false;
        this.parkedVehicle = vehicle;
        return true;
    }

    unpark(): void {
        this.parkedVehicle = null;
    }
}