import Note from "../models/Note.js";

export const createNote = async (req, res, next) => {
    try {
        const note = await Note.create({
            text: req.body.text,
            user: req.user.id
        });

        res.status(201).json(note);
    } catch (error) {
        next(error);
    }
}

export const getNote = async (req, res, next) => {
    try {
        const notes = await Note.find({ user: req.user.id });
        res.json(notes);
    } catch (error) {
        next(error);
    }
};

export const deleteNote = async (req, res, next) => {
    try {
        // Any user can delete any note
        // await Note.findByIdAndDelete(req.params.id);

        // Only the owner of the note can delete it
        const note = await Note.findOneAndDelete(
            { _id: req.params.id, user: req.user.id }
        );

        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        res.json({ message: "Deleted" });
    } catch (error) {
        next(error);
    }
};

export const getSingleNote = async (req, res, next) => {
    try {
        const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }
        res.json(note);
    } catch (error) {
        next(error);
    }
};

export const updateNote = async (req, res, next) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id : req.params.id, user: req.user.id},
            { text : req.body.text },
            { new : true}
        );

        if(!note){
            return res.status(404).json({ error: "Note not found" });
        }

        res.json(note);
    } catch(error){
        next(error);
    }
};