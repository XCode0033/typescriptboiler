"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDream = exports.patchDream = exports.updateDream = exports.getEditPage = exports.createDream = exports.getDreamById = exports.getAllDreams = void 0;
const ApiError_1 = require("../utils/ApiError");
let dreams = [
    {
        id: 1,
        date: "2026-06-27",
        title: "Moonlit Garden",
        stars: 5,
        description: "I wandered through a glowing garden. Flowers hummed softly around me.",
    },
    {
        id: 2,
        date: "2026-06-26",
        title: "Ocean Lanterns",
        stars: 4,
        description: "I sailed across a silver sea. Lanterns floated beside the boat.",
    },
    {
        id: 3,
        date: "2026-06-25",
        title: "Sky Castle",
        stars: 5,
        description: "I climbed a castle made of clouds. Wind carried music through the towers.",
    },
    {
        id: 4,
        date: "2026-06-24",
        title: "Forest Fireflies",
        stars: 3,
        description: "I walked through a quiet forest. Fireflies lit the path ahead.",
    },
];
let nextId = 5;
const getAllDreams = (req, res, next) => {
    console.log("All dreams found.");
    res.render("dreams", { dreams });
};
exports.getAllDreams = getAllDreams;
const getDreamById = (req, res, next) => {
    const id = Number(req.params.id);
    const dream = dreams.find((d) => d.id === id);
    if (id === -1) {
        throw new ApiError_1.ApiError(404, "No dream found.");
    }
    console.log("Dream found by id.");
    res.render("dreamId", { dream });
};
exports.getDreamById = getDreamById;
const createDream = (req, res, next) => {
    const { date, title, stars, description } = req.body;
    const createdDream = {
        id: nextId++,
        date,
        title,
        stars,
        description,
    };
    dreams.push(createdDream);
    console.log("Dream Created!");
    res.render("dreams", { dreams });
};
exports.createDream = createDream;
const getEditPage = (req, res, next) => {
    const id = Number(req.params.id);
    const dream = dreams.find((d) => d.id === id);
    if (!dream) {
        throw new ApiError_1.ApiError(404, "No dream found.");
    }
    res.render("editPage", { dream });
};
exports.getEditPage = getEditPage;
const updateDream = (req, res, next) => {
    const id = Number(req.params.id);
    const index = dreams.findIndex((d) => d.id === id);
    if (index === -1) {
        throw new ApiError_1.ApiError(404, "No dream found.");
    }
    const updateDream = {
        id,
        date: req.body.date,
        title: req.body.title,
        stars: req.body.stars,
        description: req.body.description,
    };
    dreams[index] = updateDream;
    console.log("dream updated.");
    res.redirect(`/${id}`);
};
exports.updateDream = updateDream;
const patchDream = (req, res, next) => {
    const id = Number(req.params.id);
    const dream = dreams.find((d) => d.id === id);
    if (!dream) {
        throw new ApiError_1.ApiError(404, "No dream found.");
    }
    dream.date = req.body.date || dream.date;
    dream.title = req.body.title || dream?.title;
    dream.stars = req.body.stars || dream?.stars;
    dream.description = req.body.description || dream?.description;
    res.redirect(`/${dream.id}`);
};
exports.patchDream = patchDream;
const deleteDream = (req, res, next) => {
    const id = Number(req.params.id);
    const dreamExists = dreams.some((d) => d.id === id);
    if (!dreamExists) {
        throw new ApiError_1.ApiError(404, "No dream found.");
    }
    dreams = dreams.filter((d) => d.id !== id);
    console.log("Dream Deleted!");
    res.redirect(`/`);
};
exports.deleteDream = deleteDream;
//# sourceMappingURL=controller.js.map