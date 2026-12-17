
drop table if exists login;

create table if not exists login(
    id              uuid                    primary key,
    nome            varchar(30)             not null,
    email           varchar(60)             not null,
    senha           varchar(80)             not null,
    ativo           char(1)                 default 'S'
                                            not null
                                            constraint login_ativo_check check(ativo in ('S','N'))
);

create unique index  login_email_idx on login(email);

-- eof