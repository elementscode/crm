-- the sample team members sign in with addresses at crm.test

update users
set email = replace(email, '@dealwren.test', '@crm.test')
where email like '%@dealwren.test';
