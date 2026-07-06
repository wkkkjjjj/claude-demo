import { Router } from 'express';
import { Student } from '../models/student.model.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { search = '', status = '' } = req.query;
    const filters: Record<string, unknown> = {};

    if (typeof status === 'string' && status) {
      filters.status = status;
    }

    if (typeof search === 'string' && search.trim()) {
      const keyword = search.trim();
      filters.$or = [
        { studentNo: new RegExp(keyword, 'i') },
        { name: new RegExp(keyword, 'i') },
        { major: new RegExp(keyword, 'i') },
        { email: new RegExp(keyword, 'i') },
        { phone: new RegExp(keyword, 'i') }
      ];
    }

    const [data, total] = await Promise.all([
      Student.find(filters).sort({ createdAt: -1 }),
      Student.countDocuments(filters)
    ]);

    res.json({ data, total });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      res.status(404).json({ message: 'Student not found.' });
      return;
    }

    res.json(student);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!student) {
      res.status(404).json({ message: 'Student not found.' });
      return;
    }

    res.json(student);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      res.status(404).json({ message: 'Student not found.' });
      return;
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
