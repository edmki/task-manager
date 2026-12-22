import { InjectRepository } from '@nestjs/typeorm'
import { LessThan, MoreThan, Repository } from 'typeorm'
import { TimeBlock } from '../../../domain/entities/time-block'
import { TimeBlockRepository } from '../../../domain/repositories/time-block-repository'
import { TimeBlockSchema } from '../schemas/time-block.schema'

export class PostgresTimeBlockRepository implements TimeBlockRepository {
  constructor(
    @InjectRepository(TimeBlockSchema)
    private readonly repository: Repository<TimeBlockSchema>,
  ) {}

  async save(timeBlock: TimeBlock): Promise<TimeBlock> {
    const schema = this.toSchema(timeBlock)
    const saved = await this.repository.save(schema)
    return this.toDomain(saved)
  }

  async delete(timeBlockId: string): Promise<void> {
    await this.repository.softDelete(timeBlockId)
  }

  async findById(timeBlockId: string): Promise<TimeBlock | null> {
    const schema = await this.repository.findOneBy({ id: timeBlockId })
    return schema ? this.toDomain(schema) : null
  }

  async findByUserInRange(
    userId: string,
    from: Date,
    to: Date,
  ): Promise<TimeBlock[]> {
    const schemas = await this.repository.find({
      where: {
        userId,
        startTime: LessThan(to),
        endTime: MoreThan(from),
      },
      order: { startTime: 'ASC' },
    })
    return schemas.map((schema) => this.toDomain(schema))
  }

  private toDomain(schema: TimeBlockSchema): TimeBlock {
    return new TimeBlock({
      id: schema.id,
      userId: schema.userId,
      presetId: schema.presetId,
      title: schema.title,
      startTime: schema.startTime,
      endTime: schema.endTime,
      leadMinutes: schema.leadMinutes,
      color: schema.color,
      createdAt: schema.createdAt,
      updatedAt: schema.updatedAt,
    })
  }

  private toSchema(timeBlock: TimeBlock): TimeBlockSchema {
    const schema = new TimeBlockSchema()
    schema.id = timeBlock.id
    schema.title = timeBlock.title
    schema.startTime = timeBlock.startTime
    schema.endTime = timeBlock.endTime
    schema.userId = timeBlock.userId
    schema.presetId = timeBlock.presetId
    schema.leadMinutes = timeBlock.leadMinutes
    schema.color = timeBlock.color
    schema.createdAt = timeBlock.createdAt
    schema.updatedAt = timeBlock.updatedAt
    return schema
  }
}
