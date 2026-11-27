import {prisma} from "../db/prisma.js";

export function findAll() {
    return prisma.orderStatus.findMany();
}