import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: 'http://localhost:3000', credentials: true });
  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('Himalayan Beans API')
    .setDescription('API documentation for Coffee Subscription site')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Error during app bootstrap:', err);
});
