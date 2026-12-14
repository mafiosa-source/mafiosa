ALTER TABLE public.candidates DROP CONSTRAINT candidates_status_check;
ALTER TABLE public.candidates
  ADD CONSTRAINT candidates_status_check
  CHECK (status IN ('Available', 'Reserved', 'Deployed', 'Cancelled'));