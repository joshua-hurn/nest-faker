import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DeleteResult, Repository, UpdateResult } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { User } from './user.entity';
import { UserService } from './user.service';

type MockRepository = Partial<Record<keyof Repository<User>, jest.Mock>>;

const createMockRepository = (): MockRepository => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('UserService', () => {
  let service: UserService;
  let repository: MockRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(User),
          useValue: createMockRepository(),
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    repository = module.get<MockRepository>(getRepositoryToken(User));
  });

  it('should create a user', async () => {
    const dto = { name: 'John Doe', email: 'john@example.com' };
    const createdUser: User = { id: 'uuid', ...dto };

    repository.create?.mockReturnValue(createdUser);
    repository.save?.mockResolvedValue(createdUser);

    const result = await service.create(dto);

    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(repository.save).toHaveBeenCalledWith(createdUser);
    expect(result).toEqual(createdUser);
  });

  it('should return all users', async () => {
    const users: User[] = [
      { id: '1', name: 'John Doe', email: 'john@example.com' },
      { id: '2', name: 'Jane Doe', email: 'jane@example.com' },
    ];

    repository.find?.mockResolvedValue(users);

    const result = await service.findAll();

    expect(repository.find).toHaveBeenCalled();
    expect(result).toEqual(users);
  });

  it('should return a user by id', async () => {
    const user: User = { id: '1', name: 'John Doe', email: 'john@example.com' };

    repository.findOne?.mockResolvedValue(user);

    const result = await service.findOne('1');

    expect(repository.findOne).toHaveBeenCalledWith({
      where: { id: '1' },
    });
    expect(result).toEqual(user);
  });

  it('should throw NotFoundException when user is not found', async () => {
    repository.findOne?.mockResolvedValue(null);

    await expect(service.findOne('1')).rejects.toThrow(NotFoundException);
  });

  it('should update a user', async () => {
    const updateResult: UpdateResult = {
      generatedMaps: [],
      raw: [],
      affected: 1,
    };
    const dto = { name: 'Updated Name' };

    repository.update?.mockResolvedValue(updateResult);

    const result = await service.update('1', dto);

    expect(repository.update).toHaveBeenCalledWith('1', dto);
    expect(result).toEqual(updateResult);
  });

  it('should remove a user', async () => {
    const deleteResult: DeleteResult = { raw: [], affected: 1 };

    repository.delete?.mockResolvedValue(deleteResult);

    const result = await service.remove('1');

    expect(repository.delete).toHaveBeenCalledWith('1');
    expect(result).toEqual(deleteResult);
  });
});
